import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
const sign = (secret, body) => createHmac('sha256', secret).update(body).digest('base64url');

export function issue(secret, payload, ttlMs, now = Date.now()) {
  const body = b64({ ...payload, exp: now + ttlMs, jti: randomBytes(8).toString('hex') });
  return `${body}.${sign(secret, body)}`;
}

export function read(secret, token, now = Date.now()) {
  if (!secret || typeof token !== 'string') return null;
  const [body, sig] = token.split('.');
  if (!body || !sig) return null;
  const want = Buffer.from(sign(secret, body));
  const got = Buffer.from(sig);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return null;
  try {
    const p = JSON.parse(Buffer.from(body, 'base64url').toString());
    return p.exp > now ? p : null;
  } catch { return null; }
}

export const ROLES = { admin: 3, reviewer: 2, partner: 1 };

/** Server-side role check. Roles come from the invited user record, never from the client. */
export function requireRole(min, config) {
  return (req, res, next) => {
    const h = req.headers.authorization || '';
    const p = read(config.authSecret, h.startsWith('Bearer ') ? h.slice(7) : '');
    if (!p || p.kind !== 'session' || (ROLES[p.role] ?? 0) < ROLES[min]) return res.status(401).json({ error: 'unauthorized' });
    req.user = { email: p.e, role: p.role };
    next();
  };
}
