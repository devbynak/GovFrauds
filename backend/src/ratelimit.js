import { createHash, randomBytes } from 'node:crypto';

/**
 * In-memory fixed-window limiter. The key is a hash of the client address and a random salt that
 * rotates every hour, so the key cannot be linked across hours. Nothing here is written to disk,
 * a database or a log (rule 2). A restart clears it.
 */
export function createLimiter({ max, windowMs = 3600_000, now = () => Date.now() }) {
  let salt = randomBytes(16);
  let saltAt = now();
  const hits = new Map();

  function rotate() {
    if (now() - saltAt >= 3600_000) { salt = randomBytes(16); saltAt = now(); hits.clear(); }
  }
  function key(addr) { return createHash('sha256').update(salt).update(String(addr)).digest('base64url'); }

  return {
    take(addr) {
      rotate();
      const k = key(addr);
      const t = now();
      const e = hits.get(k);
      if (!e || t - e.start >= windowMs) { hits.set(k, { start: t, n: 1 }); return true; }
      e.n += 1;
      return e.n <= max;
    },
    size: () => hits.size,
  };
}
