/**
 * Moderation rules as a pure state machine, so they can be tested without a screen and reused
 * by the server in Phase D. Rules enforced here:
 *  - High severity (3 or 4) or clustered reports need two different reviewers.
 *  - Changing the redactions cancels any earlier approval.
 *  - The raw text is deleted the moment a decision is made.
 */
import { detectIdentifiers, redact } from '../identifiers';

export type DeskStatus = 'open' | 'awaiting_second' | 'published' | 'declined';

export interface DeskItem {
  ref: string;
  category: string;
  severity: 1 | 2 | 3 | 4;
  stateSlug: string;
  officeSlug: string;
  /** Whole days since receipt. Day precision only (rule 2). */
  ageDays: number;
  clustered: boolean;
  /** Raw text as sent. Set to null once a decision is made. */
  raw: string | null;
  redactions: { start: number; end: number }[];
  status: DeskStatus;
  approvals: string[];
  declineReason?: string;
  /** Text that may be shown publicly. Only set when published. */
  publicText?: string;
}

export const needsTwoReviewers = (i: Pick<DeskItem, 'severity' | 'clustered'>) => i.severity >= 3 || i.clustered;

export type SlaState = 'within' | 'due_soon' | 'breached';
/** Internal review target, never shown to the public as a promise (rule 7). */
export function slaState(ageDays: number, targetDays: number): SlaState {
  if (ageDays > targetDays) return 'breached';
  if (ageDays >= targetDays - 1) return 'due_soon';
  return 'within';
}

export type Result = { ok: true; item: DeskItem } | { ok: false; error: string };
const fail = (error: string): Result => ({ ok: false, error });
const isDecided = (i: DeskItem) => i.status === 'published' || i.status === 'declined';

export function addRedaction(item: DeskItem, range: { start: number; end: number }): Result {
  if (isDecided(item) || item.raw === null) return fail('This report has already been decided.');
  if (range.start < 0 || range.end > item.raw.length || range.start >= range.end) return fail('That selection is not valid.');
  const merged = [...item.redactions, range].sort((a, b) => a.start - b.start).reduce<{ start: number; end: number }[]>((acc, r) => {
    const last = acc[acc.length - 1];
    if (last && r.start <= last.end) last.end = Math.max(last.end, r.end);
    else acc.push({ ...r });
    return acc;
  }, []);
  return { ok: true, item: { ...item, redactions: merged, approvals: [], status: 'open' } };
}

export function clearRedactions(item: DeskItem): Result {
  if (isDecided(item)) return fail('This report has already been decided.');
  return { ok: true, item: { ...item, redactions: [], approvals: [], status: 'open' } };
}

/** Anything the detector found that has not been redacted yet. Blocks publishing so nothing slips through. */
export function unredactedIdentifiers(item: DeskItem) {
  if (item.raw === null) return [];
  return detectIdentifiers(item.raw).filter((h) => !item.redactions.some((r) => r.start <= h.start && r.end >= h.end));
}

export function approve(item: DeskItem, actor: string): Result {
  if (isDecided(item) || item.raw === null) return fail('This report has already been decided.');
  if (item.approvals.includes(actor)) return fail('You already approved this. A different reviewer must give the second approval.');
  const open = unredactedIdentifiers(item);
  if (open.length > 0) return fail(`Redact or confirm ${open.length} possible identifier${open.length === 1 ? '' : 's'} before approving.`);
  const approvals = [...item.approvals, actor];
  if (needsTwoReviewers(item) && approvals.length < 2) return { ok: true, item: { ...item, approvals, status: 'awaiting_second' } };
  return {
    ok: true,
    item: { ...item, approvals, status: 'published', publicText: redact(item.raw, item.redactions), raw: null },
  };
}

export function decline(item: DeskItem, actor: string, reason: string): Result {
  if (isDecided(item)) return fail('This report has already been decided.');
  if (!actor) return fail('A reviewer is required.');
  if (reason.trim().length < 5) return fail('Give a short reason. It goes in the audit log.');
  return { ok: true, item: { ...item, status: 'declined', declineReason: reason.trim(), raw: null, publicText: undefined } };
}
