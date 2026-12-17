/**
 * Hash-chained, append-only log (CLAUDE.md rule 5). Each entry's hash covers the previous hash,
 * so changing or removing any entry breaks every entry after it. This module is pure and shared
 * in spirit with the backend; the real log is written by the server in Phase D. In the
 * Phase C desk prototype it records actions in memory so the chain can be seen working.
 */
export interface AuditEntry {
  seq: number;
  at: string;
  actor: string;
  action: string;
  /** What the action was done to. A reference, never report text. */
  subject: string;
  prevHash: string;
  hash: string;
}

export const GENESIS = '0'.repeat(64);

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

const material = (e: Omit<AuditEntry, 'hash'>) => JSON.stringify([e.seq, e.at, e.actor, e.action, e.subject, e.prevHash]);

export async function appendEntry(log: readonly AuditEntry[], draft: { actor: string; action: string; subject: string; at?: string }): Promise<AuditEntry[]> {
  const prev = log[log.length - 1];
  const base = { seq: log.length + 1, at: draft.at ?? new Date().toISOString(), actor: draft.actor, action: draft.action, subject: draft.subject, prevHash: prev?.hash ?? GENESIS };
  return [...log, { ...base, hash: await sha256Hex(material(base)) }];
}

/** Returns the sequence number of the first broken entry, or null when the whole chain is intact. */
export async function verifyChain(log: readonly AuditEntry[]): Promise<number | null> {
  let prev = GENESIS;
  for (const e of log) {
    if (e.prevHash !== prev) return e.seq;
    const { hash, ...rest } = e;
    if ((await sha256Hex(material(rest))) !== hash) return e.seq;
    prev = hash;
  }
  return null;
}
