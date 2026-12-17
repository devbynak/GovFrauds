import { createHash } from 'node:crypto';

export const GENESIS = '0'.repeat(64);

const digest = (e) => createHash('sha256').update(`${e.seq}|${e.at}|${e.actor}|${e.action}|${e.subject}|${e.prev}`).digest('hex');

/** Append-only, hash-chained. Entries carry references only, never report text. */
export function buildEntry(prevEntry, { actor, action, subject }, at = new Date().toISOString().slice(0, 10)) {
  const e = { seq: prevEntry ? prevEntry.seq + 1 : 1, at, actor, action, subject, prev: prevEntry ? prevEntry.hash : GENESIS };
  return { ...e, hash: digest(e) };
}

/** Returns the seq of the first broken entry, or null if the chain is intact. */
export function verifyChain(entries) {
  let prev = GENESIS;
  for (const [i, e] of entries.entries()) {
    if (e.seq !== i + 1 || e.prev !== prev || e.hash !== digest(e)) return e.seq;
    prev = e.hash;
  }
  return null;
}
