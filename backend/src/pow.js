import { createHash } from 'node:crypto';
import { issue, read } from './auth.js';

/** Cookie free bot cost: the client finds a nonce so sha256(token + nonce) starts with `bits` zero bits. */
export function leadingZeroBits(buf) {
  let n = 0;
  for (const b of buf) {
    if (b === 0) { n += 8; continue; }
    n += Math.clz32(b) - 24;
    break;
  }
  return n;
}

export function newChallenge(config) {
  return { token: issue(config.authSecret, { kind: 'pow' }, 5 * 60_000), bits: config.powBits };
}

export function createPowVerifier(config) {
  const used = new Set();
  return (token, nonce) => {
    if (config.powBits <= 0) return true;
    const p = read(config.authSecret, token);
    if (!p || p.kind !== 'pow' || used.has(p.jti)) return false;
    const ok = leadingZeroBits(createHash('sha256').update(`${token}${nonce}`).digest()) >= config.powBits;
    if (ok) { used.add(p.jti); if (used.size > 5000) used.clear(); }
    return ok;
  };
}
