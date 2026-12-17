// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { appendEntry, GENESIS, verifyChain, type AuditEntry } from './audit';

async function build(n: number): Promise<AuditEntry[]> {
  let log: AuditEntry[] = [];
  for (let i = 0; i < n; i++) log = await appendEntry(log, { actor: 'reviewer-a', action: 'approve', subject: `SMP-000${i}`, at: `2026-12-0${i + 1}T10:00:00Z` });
  return log;
}

describe('audit chain', () => {
  it('starts from the genesis hash and links each entry to the last', async () => {
    const log = await build(3);
    expect(log[0].prevHash).toBe(GENESIS);
    expect(log[1].prevHash).toBe(log[0].hash);
    expect(log[2].prevHash).toBe(log[1].hash);
    expect(await verifyChain(log)).toBeNull();
  });
  it('detects an edited entry', async () => {
    const log = await build(3);
    const bad = log.map((e) => (e.seq === 2 ? { ...e, action: 'decline' } : e));
    expect(await verifyChain(bad)).toBe(2);
  });
  it('detects a removed entry', async () => {
    const log = await build(3);
    expect(await verifyChain([log[0], log[2]])).toBe(3);
  });
  it('does not mutate the previous log (append-only API)', async () => {
    const log = await build(1);
    const next = await appendEntry(log, { actor: 'a', action: 'x', subject: 'y' });
    expect(log).toHaveLength(1);
    expect(next).toHaveLength(2);
  });
});
