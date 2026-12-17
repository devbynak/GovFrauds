import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { createMemoryStore } from '../src/store/memory.js';
import { newSecret, codeAt } from '../src/totp.js';
import { issue } from '../src/auth.js';
import { verifyChain } from '../src/audit.js';
import { createLimiter } from '../src/ratelimit.js';

const body = (o = {}) => ({ text: 'A clerk asked for extra money to process a routine certificate at the office.', category: 'bribe', office: 'revenue', state: 'kerala', severity: 1, ...o });
const mk = (env = {}) => {
  const config = loadConfig({ AUTH_SECRET: 's'.repeat(32), REVIEWERS_ON_DUTY: '2', ...env });
  const store = createMemoryStore();
  const sent = [];
  const app = createApp({ config, store, mailer: { send: async (e, t) => sent.push([e, t]) } });
  return { app, store, config, sent };
};

describe('POST /api/reports', () => {
  it('returns no id, no receipt, no body (rule 3)', async () => {
    const { app } = mk();
    const res = await request(app).post('/api/reports').send(body());
    expect(res.status).toBe(204);
    expect(res.text).toBe('');
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('rejects invalid and unknown fields', async () => {
    const { app } = mk();
    expect((await request(app).post('/api/reports').send(body({ text: 'short' }))).status).toBe(400);
    expect((await request(app).post('/api/reports').send({ ...body(), email: 'a@b.co' })).status).toBe(400);
  });

  it('stores day precision only and never an address or agent', async () => {
    const { app, store } = mk();
    await request(app).post('/api/reports').set('User-Agent', 'SecretAgent/9').set('X-Forwarded-For', '203.0.113.9').send(body());
    const [r] = await store.listReports();
    expect(r.receivedDay).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const dump = JSON.stringify(r);
    expect(dump).not.toMatch(/SecretAgent|203\.0\.113|127\.0\.0\.1|::1|ffff/);
  });

  it('writes nothing to console during a submission', async () => {
    const { app } = mk();
    const seen = [];
    const orig = ['log', 'info', 'warn', 'error'].map((k) => [k, console[k]]);
    for (const [k] of orig) console[k] = (...a) => seen.push(a.join(' '));
    await request(app).post('/api/reports').set('User-Agent', 'SecretAgent/9').send(body());
    for (const [k, f] of orig) console[k] = f;
    expect(seen).toEqual([]);
  });

  it('rate limits per hour and honours the pause switch', async () => {
    const { app } = mk({ SUBMITS_PER_HOUR: '2' });
    const codes = [];
    for (let i = 0; i < 3; i++) codes.push((await request(app).post('/api/reports').send(body({ text: body().text + i.toString().repeat(3) }))).status);
    expect(codes).toEqual([204, 204, 429]);
    const p = mk({ INTAKE_PAUSED: 'true' });
    expect((await request(p.app).post('/api/reports').send(body())).status).toBe(503);
  });

  it('enforces staged rollout', async () => {
    const { app } = mk({ ENABLED_STATES: 'kerala' });
    expect((await request(app).post('/api/reports').send(body({ state: 'assam' }))).status).toBe(422);
    expect((await request(app).post('/api/reports').send(body())).status).toBe(204);
  });

  it('flags duplicates as a cluster and keeps both', async () => {
    const { app, store } = mk({ SUBMITS_PER_HOUR: '9' });
    await request(app).post('/api/reports').send(body());
    await request(app).post('/api/reports').send(body());
    const all = await store.listReports();
    expect(all).toHaveLength(2);
    expect(all.every((x) => x.clustered)).toBe(true);
  });
});

describe('rate limiter', () => {
  it('rotates its salt hourly and keeps nothing after', () => {
    let t = 0;
    const l = createLimiter({ max: 1, now: () => t });
    expect(l.take('a')).toBe(true);
    expect(l.take('a')).toBe(false);
    t = 3600_001;
    expect(l.take('a')).toBe(true);
    expect(l.size()).toBe(1);
  });
});

describe('desk', () => {
  async function login(ctx, email, role) {
    const totpSecret = newSecret();
    await ctx.store.addUser({ email, role, totpSecret });
    await request(ctx.app).post('/api/desk/auth/request').send({ email });
    const token = ctx.sent.at(-1)[1];
    const res = await request(ctx.app).post('/api/desk/auth/verify').send({ token, code: codeAt(totpSecret, Date.now()) });
    return { res, token, totpSecret };
  }

  it('is invite only and answers the same for unknown addresses', async () => {
    const ctx = mk();
    const res = await request(ctx.app).post('/api/desk/auth/request').send({ email: 'nobody@example.org' });
    expect(res.status).toBe(202);
    expect(ctx.sent).toHaveLength(0);
  });

  it('needs the magic link and a valid TOTP, and the link is single use', async () => {
    const ctx = mk();
    const a = await login(ctx, 'a@example.org', 'reviewer');
    expect(a.res.status).toBe(200);
    const again = await request(ctx.app).post('/api/desk/auth/verify').send({ token: a.token, code: codeAt(a.totpSecret, Date.now()) });
    expect(again.status).toBe(401);
    await ctx.store.addUser({ email: 'b@example.org', role: 'reviewer', totpSecret: newSecret() });
    const t = issue(ctx.config.authSecret, { kind: 'magic', e: 'b@example.org' }, 60_000);
    expect((await request(ctx.app).post('/api/desk/auth/verify').send({ token: t, code: '000000' })).status).toBe(401);
  });

  it('enforces roles on the server and hides raw text from partners', async () => {
    const ctx = mk();
    await request(ctx.app).post('/api/reports').send(body());
    const p = await login(ctx, 'p@example.org', 'partner');
    const auth = { Authorization: `Bearer ${p.res.body.token}` };
    expect((await request(ctx.app).get('/api/desk/queue')).status).toBe(401);
    const q = await request(ctx.app).get('/api/desk/queue').set(auth);
    expect(q.status).toBe(200);
    expect(q.body.items[0].raw).toBeUndefined();
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(auth)).status).toBe(401);
  });

  it('applies the two reviewer rule, deletes raw text and keeps an intact audit chain', async () => {
    const ctx = mk();
    await request(ctx.app).post('/api/reports').send(body({ severity: 3 }));
    const a = await login(ctx, 'a@example.org', 'reviewer');
    const b = await login(ctx, 'b@example.org', 'reviewer');
    const A = { Authorization: `Bearer ${a.res.body.token}` };
    const B = { Authorization: `Bearer ${b.res.body.token}` };
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(A)).status).toBe(204);
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(A)).status).toBe(409);
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(B)).status).toBe(204);
    const r = await ctx.store.getReport('R-000001');
    expect(r.status).toBe('published');
    expect(r.raw).toBeNull();
    const log = await ctx.store.auditLog();
    expect(log).toHaveLength(2);
    expect(JSON.stringify(log)).not.toContain('clerk');
    expect(verifyChain(log)).toBeNull();
    log[0].actor = 'x@evil.org';
    expect(verifyChain(log)).toBe(1);
  });

  it('blocks approval while a detected identifier is unredacted', async () => {
    const ctx = mk();
    await request(ctx.app).post('/api/reports').send(body({ text: 'Call the officer on 9876543210 who demanded money for the certificate.' }));
    const a = await login(ctx, 'a@example.org', 'reviewer');
    const A = { Authorization: `Bearer ${a.res.body.token}` };
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(A)).status).toBe(409);
    const t = 'Call the officer on '.length;
    await request(ctx.app).post('/api/desk/reports/R-000001/redact').set(A).send({ start: t, end: t + 10 });
    expect((await request(ctx.app).post('/api/desk/reports/R-000001/approve').set(A)).status).toBe(204);
    const pub = await request(ctx.app).get('/api/reports');
    expect(pub.body.reports[0].text).not.toContain('9876543210');
    expect(pub.body.reports[0].note).toMatch(/allegation/i);
  });
});

describe('backlog', () => {
  it('never promises a review time and changes its text with state', async () => {
    const idle = mk({ REVIEWERS_ON_DUTY: '0' });
    const res = await request(idle.app).get('/api/backlog');
    expect(res.body.state).toBe('busy');
    expect(res.body.text).not.toMatch(/\b\d+\s*(hours?|days?)\b/i);
    const paused = mk({ INTAKE_PAUSED: 'true' });
    expect((await request(paused.app).get('/api/backlog')).body.state).toBe('paused');
    const ok = mk();
    expect((await request(ok.app).get('/api/backlog')).body.state).toBe('normal');
  });
});

describe('headers and cors', () => {
  it('sets strict headers and no cors by default', async () => {
    const { app } = mk();
    const res = await request(app).get('/api/health').set('Origin', 'https://evil.example');
    expect(res.headers['access-control-allow-origin']).toBeUndefined();
    expect(res.headers['strict-transport-security']).toMatch(/max-age=63072000/);
    expect(res.headers['content-security-policy']).toMatch(/default-src 'none'/);
  });
  it('allows only listed origins', async () => {
    const { app } = mk({ CORS_ORIGINS: 'https://site.example' });
    const ok = await request(app).get('/api/health').set('Origin', 'https://site.example');
    expect(ok.headers['access-control-allow-origin']).toBe('https://site.example');
  });
});
