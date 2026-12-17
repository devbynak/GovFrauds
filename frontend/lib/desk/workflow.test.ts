import { describe, expect, it } from 'vitest';
import { addRedaction, approve, clearRedactions, decline, needsTwoReviewers, slaState, unredactedIdentifiers, type DeskItem } from './workflow';

const base = (over: Partial<DeskItem> = {}): DeskItem => ({
  ref: 'SMP-D001', category: 'Bribe demanded', severity: 2, stateSlug: 'kerala', officeSlug: 'police', ageDays: 1,
  clustered: false, raw: 'A clerk asked for money.', redactions: [], status: 'open', approvals: [], ...over,
});
const ok = (r: ReturnType<typeof approve>) => { if (!r.ok) throw new Error(r.error); return r.item; };

describe('two-reviewer rule', () => {
  it('applies to high severity or clustered items only', () => {
    expect(needsTwoReviewers({ severity: 2, clustered: false })).toBe(false);
    expect(needsTwoReviewers({ severity: 3, clustered: false })).toBe(true);
    expect(needsTwoReviewers({ severity: 1, clustered: true })).toBe(true);
  });
  it('publishes a normal item on one approval', () => {
    expect(ok(approve(base(), 'a')).status).toBe('published');
  });
  it('holds a serious item for a second, different reviewer', () => {
    const first = ok(approve(base({ severity: 4 }), 'a'));
    expect(first.status).toBe('awaiting_second');
    const same = approve(first, 'a');
    expect(same.ok).toBe(false);
    expect(ok(approve(first, 'b')).status).toBe('published');
  });
});

describe('raw text is deleted on decision', () => {
  it('on publish, keeps only the redacted public text', () => {
    const item = base({ raw: 'Call 9876543210 now' });
    const withR = ok(addRedaction(item, { start: 5, end: 15 }) as never);
    const done = ok(approve(withR, 'a'));
    expect(done.raw).toBeNull();
    expect(done.publicText).toBe('Call [REDACTED] now');
  });
  it('on decline, keeps nothing', () => {
    const r = decline(base(), 'a', 'Not specific enough');
    expect(r.ok && r.item.raw).toBeNull();
    expect(r.ok && r.item.publicText).toBeUndefined();
  });
  it('refuses any further action after a decision', () => {
    const done = ok(approve(base(), 'a'));
    expect(approve(done, 'b').ok).toBe(false);
    expect(decline(done, 'b', 'later change of mind').ok).toBe(false);
    expect(addRedaction(done, { start: 0, end: 1 }).ok).toBe(false);
  });
});

describe('identifiers must be dealt with before approval', () => {
  const item = base({ raw: 'Mail sample@example.org for details' });
  it('blocks approval while a detected identifier is unredacted', () => {
    expect(unredactedIdentifiers(item)).toHaveLength(1);
    const r = approve(item, 'a');
    expect(r.ok).toBe(false);
  });
  it('allows approval once it is covered', () => {
    const covered = ok(addRedaction(item, { start: 5, end: 23 }) as never);
    expect(approve(covered, 'a').ok).toBe(true);
  });
});

describe('redaction edits', () => {
  it('cancel earlier approvals', () => {
    const first = ok(approve(base({ severity: 3, raw: 'abcdef ghij' }), 'a'));
    const edited = addRedaction(first, { start: 0, end: 3 });
    expect(edited.ok && edited.item.approvals).toEqual([]);
    expect(edited.ok && edited.item.status).toBe('open');
  });
  it('merges overlapping ranges and rejects invalid ones', () => {
    const a = ok(addRedaction(base({ raw: '0123456789' }), { start: 1, end: 4 }) as never);
    const b = addRedaction(a, { start: 3, end: 6 });
    expect(b.ok && b.item.redactions).toEqual([{ start: 1, end: 6 }]);
    expect(addRedaction(a, { start: 5, end: 99 }).ok).toBe(false);
    expect(clearRedactions(a).ok).toBe(true);
  });
});

describe('decline', () => {
  it('needs a reason', () => expect(decline(base(), 'a', ' ').ok).toBe(false));
});

describe('slaState', () => {
  it('compares age against the target', () => {
    expect(slaState(0, 3)).toBe('within');
    expect(slaState(2, 3)).toBe('due_soon');
    expect(slaState(3, 3)).toBe('due_soon');
    expect(slaState(4, 3)).toBe('breached');
  });
});
