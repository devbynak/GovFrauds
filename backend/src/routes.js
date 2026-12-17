import express from 'express';
import { z } from 'zod';
import { createHash } from 'node:crypto';
import { issue, read, requireRole } from './auth.js';
import { verifyTotp } from './totp.js';
import { verifyChain } from './audit.js';
import { detectIdentifiers } from './identifiers.js';
import { backlogState } from './backlog.js';
import { createLimiter } from './ratelimit.js';

const submitSchema = z.object({
  text: z.string().min(40).max(3000),
  category: z.string().min(1).max(60),
  office: z.string().min(1).max(60),
  state: z.string().min(1).max(60),
  severity: z.number().int().min(1).max(4).default(1),
}).strict();

const today = () => new Date().toISOString().slice(0, 10);
const needsTwo = (r) => r.severity >= 3 || r.clustered;

export function reportRoutes({ store, config }) {
  const r = express.Router();
  const perHour = createLimiter({ max: config.submitsPerHour });
  const flood = createLimiter({ max: config.floodPerMinute, windowMs: 60_000 });

  // Rule 3: no id, no receipt, no body. Rule 2: no address, agent or time is stored or logged.
  r.post('/api/reports', async (req, res) => {
    if (config.intakePaused) return res.status(503).set('Retry-After', '3600').end();
    if (!flood.take(req.ip)) return res.status(429).end();
    if (!perHour.take(req.ip)) return res.status(429).end();
    const parsed = submitSchema.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: 'invalid' });
    const d = parsed.data;
    if (config.enabledStates.length && !config.enabledStates.includes(d.state)) return res.status(422).json({ error: 'not_enabled' });
    if (config.enabledOfficeTypes.length && !config.enabledOfficeTypes.includes(d.office)) return res.status(422).json({ error: 'not_enabled' });
    const hits = detectIdentifiers(d.text);
    const dupe = createHash('sha256').update(d.text.toLowerCase().replace(/\s+/g, ' ')).digest('hex');
    const existing = await store.listReports((x) => x.dupeKey === dupe);
    const ref = await store.addReport({
      raw: d.text, category: d.category, office: d.office, state: d.state, severity: d.severity,
      receivedDay: today(), identifierHits: hits.length, dupeKey: dupe, publicText: null,
    });
    if (existing.length) { // flag, never delete
      for (const x of [...existing, await store.getReport(ref)]) { x.clustered = true; await store.saveReport(x); }
    }
    res.status(204).end();
  });

  r.get('/api/backlog', async (_req, res) => {
    res.set('Cache-Control', 'public, max-age=60').json(backlogState(await store.listReports(), config));
  });

  r.get('/api/reports', async (_req, res) => {
    const pub = (await store.listReports((x) => x.status === 'published')).map((x) => ({
      ref: x.ref, category: x.category, office: x.office, state: x.state, severity: x.severity, day: x.receivedDay, text: x.publicText,
      note: 'Allegation, not a finding.',
    }));
    res.json({ reports: pub });
  });
  return r;
}

export function deskRoutes({ store, config, mailer = { send: async () => {} } }) {
  const r = express.Router();
  const used = new Set();
  const authLimit = createLimiter({ max: 10 });

  r.post('/api/desk/auth/request', async (req, res) => {
    if (!authLimit.take(req.ip)) return res.status(429).end();
    const email = String(req.body?.email || '').toLowerCase();
    const u = await store.getUser(email);
    if (u) await mailer.send(email, issue(config.authSecret, { kind: 'magic', e: email }, 15 * 60_000));
    res.status(202).end(); // same answer whether or not the address is invited
  });

  r.post('/api/desk/auth/verify', async (req, res) => {
    if (!authLimit.take(req.ip)) return res.status(429).end();
    const p = read(config.authSecret, req.body?.token);
    const u = p?.kind === 'magic' ? await store.getUser(p.e) : null;
    if (!u || used.has(p.jti) || !verifyTotp(u.totpSecret, req.body?.code)) return res.status(401).json({ error: 'unauthorized' });
    used.add(p.jti);
    res.json({ token: issue(config.authSecret, { kind: 'session', e: u.email, role: u.role }, 8 * 3600_000) });
  });

  const view = (x, role) => ({
    ref: x.ref, category: x.category, office: x.office, state: x.state, severity: x.severity, day: x.receivedDay,
    status: x.status, clustered: x.clustered, approvals: x.approvals, twoReviewers: needsTwo(x),
    raw: role === 'partner' ? undefined : x.raw, publicText: x.publicText,
  });

  r.get('/api/desk/queue', requireRole('partner', config), async (req, res) => {
    res.set('Cache-Control', 'no-store').json({ items: (await store.listReports()).map((x) => view(x, req.user.role)) });
  });

  r.get('/api/desk/audit', requireRole('reviewer', config), async (_req, res) => {
    const log = await store.auditLog();
    res.json({ log, intact: verifyChain(log) === null });
  });

  r.post('/api/desk/reports/:ref/redact', requireRole('reviewer', config), async (req, res) => {
    const x = await store.getReport(req.params.ref);
    const s = Number(req.body?.start), e = Number(req.body?.end);
    if (!x || x.raw == null || !(s >= 0 && e > s && e <= x.raw.length)) return res.status(400).json({ error: 'invalid' });
    x.redactions.push({ start: s, end: e });
    x.approvals = []; // an edit cancels earlier approvals
    x.status = 'open';
    await store.saveReport(x);
    await store.appendAudit({ actor: req.user.email, action: 'redact', subject: x.ref });
    res.status(204).end();
  });

  r.post('/api/desk/reports/:ref/approve', requireRole('reviewer', config), async (req, res) => {
    const x = await store.getReport(req.params.ref);
    if (!x || x.raw == null) return res.status(409).json({ error: 'not_open' });
    if (x.approvals.includes(req.user.email)) return res.status(409).json({ error: 'same_reviewer' });
    const covered = (h) => x.redactions.some((q) => q.start <= h.start && q.end >= h.end);
    if (detectIdentifiers(x.raw).some((h) => !covered(h))) return res.status(409).json({ error: 'unredacted_identifiers' });
    x.approvals.push(req.user.email);
    if (x.approvals.length >= (needsTwo(x) ? 2 : 1)) {
      const parts = []; let at = 0;
      for (const q of [...x.redactions].sort((a, b) => a.start - b.start)) {
        if (q.start < at) continue;
        parts.push(x.raw.slice(at, q.start), '[removed]'); at = q.end;
      }
      parts.push(x.raw.slice(at));
      x.publicText = parts.join('');
      x.status = 'published';
      x.raw = null; // raw text deleted on decision
    } else x.status = 'awaiting_second';
    await store.saveReport(x);
    await store.appendAudit({ actor: req.user.email, action: x.status === 'published' ? 'approve+publish' : 'approve', subject: x.ref });
    res.status(204).end();
  });

  r.post('/api/desk/reports/:ref/decline', requireRole('reviewer', config), async (req, res) => {
    const x = await store.getReport(req.params.ref);
    if (!x || x.raw == null) return res.status(409).json({ error: 'not_open' });
    if (!String(req.body?.reason || '').trim()) return res.status(400).json({ error: 'reason_required' });
    x.status = 'declined'; x.raw = null; x.approvals = [];
    await store.saveReport(x);
    await store.appendAudit({ actor: req.user.email, action: 'decline', subject: x.ref });
    res.status(204).end();
  });

  return r;
}
