'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Notice } from '@/components/site/Notice';
import { Badge, Button, Dialog, Icon, SampleDataLabel, Select, SeverityBadge, Textarea } from '@/components/ui';
import { appendEntry, verifyChain, type AuditEntry } from '@/lib/audit';
import { regionBySlug } from '@/lib/geo';
import { detectIdentifiers, kindLabel, redact } from '@/lib/identifiers';
import { officeBySlug } from '@/lib/offices';
import {
  addRedaction, approve, clearRedactions, decline, needsTwoReviewers, slaState, unredactedIdentifiers,
  type DeskItem, type Result, type SlaState,
} from '@/lib/desk/workflow';
import type { Severity } from '@/lib/theme';

const ACTORS = ['Reviewer A', 'Reviewer B'];
const slaUi: Record<SlaState, { label: string; tone: 'success' | 'warning' | 'danger' }> = {
  within: { label: 'Within target', tone: 'success' },
  due_soon: { label: 'Due soon', tone: 'warning' },
  breached: { label: 'Past target', tone: 'danger' },
};
const shortcuts: [string, string][] = [
  ['j / k', 'Next or previous report'], ['s', 'Redact the selected text'], ['x', 'Redact all suggested identifiers'], ['u', 'Undo all redactions'],
  ['a', 'Approve as the current reviewer'], ['d', 'Decline with a reason'], ['1 / 2', 'Act as Reviewer A or B'], ['/', 'Filter the queue'], ['?', 'Show this help'],
];

/**
 * Moderation workspace (prototype). State is in memory and the data is sample only, so a reload
 * resets it. The rules live in lib/desk/workflow.ts and the log in lib/audit.ts, which the
 * server reuses in Phase D together with real sign-in and two-factor login.
 */
export function DeskWorkspace({ initial, targetDays }: { initial: DeskItem[]; targetDays: number }) {
  const [items, setItems] = useState(initial);
  const [sel, setSel] = useState(0);
  const [actor, setActor] = useState(ACTORS[0]);
  const [log, setLog] = useState<AuditEntry[]>([]);
  const [intact, setIntact] = useState(true);
  const [msg, setMsg] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);
  const [declineOpen, setDeclineOpen] = useState(false);
  const [reason, setReason] = useState('');
  const [filter, setFilter] = useState('');
  const rawRef = useRef<HTMLTextAreaElement>(null);
  const filterRef = useRef<HTMLInputElement>(null);

  const queue = useMemo(
    () => items.filter((i) => `${i.ref} ${i.category}`.toLowerCase().includes(filter.toLowerCase()))
      .sort((a, b) => Number(a.status === 'published' || a.status === 'declined') - Number(b.status === 'published' || b.status === 'declined') || b.ageDays - a.ageDays),
    [items, filter],
  );
  const item = queue[Math.min(sel, queue.length - 1)];
  const counts = useMemo(() => ({
    open: items.filter((i) => i.status === 'open' || i.status === 'awaiting_second').length,
    breached: items.filter((i) => (i.status === 'open' || i.status === 'awaiting_second') && slaState(i.ageDays, targetDays) === 'breached').length,
    second: items.filter((i) => i.status === 'awaiting_second').length,
  }), [items, targetDays]);

  useEffect(() => { void verifyChain(log).then((bad) => setIntact(bad === null)); }, [log]);

  const record = useCallback(async (action: string, subject: string) => setLog((l) => l), []);
  const commit = useCallback(async (r: Result, action: string, ok: string) => {
    if (!r.ok) { setMsg(r.error); return; }
    setItems((xs) => xs.map((x) => (x.ref === r.item.ref ? r.item : x)));
    setLog(await appendEntry(log, { actor, action, subject: r.item.ref }));
    setMsg(ok);
  }, [log, actor]);
  void record;

  const redactSelection = useCallback(() => {
    const el = rawRef.current;
    if (!item || !el || el.selectionStart === el.selectionEnd) { setMsg('Select some text in the report first, then redact it.'); return; }
    void commit(addRedaction(item, { start: el.selectionStart, end: el.selectionEnd }), 'redact selection', 'Selection redacted. Earlier approvals were cancelled.');
  }, [item, commit]);

  const redactSuggested = useCallback(() => {
    if (!item || item.raw === null) return;
    const open = unredactedIdentifiers(item);
    if (open.length === 0) { setMsg('No suggested identifiers left to redact.'); return; }
    let cur: Result = { ok: true, item };
    for (const h of open) if (cur.ok) cur = addRedaction(cur.item, { start: h.start, end: h.end });
    void commit(cur, 'redact suggestions', `Redacted ${open.length} suggested identifier${open.length === 1 ? '' : 's'}.`);
  }, [item, commit]);

  const doApprove = useCallback(() => {
    if (!item) return;
    const r = approve(item, actor);
    void commit(r, r.ok && r.item.status === 'published' ? 'approve and publish' : 'approve (first of two)',
      r.ok && r.item.status === 'published' ? 'Published. The raw text was deleted.' : 'Approved. A different reviewer must give the second approval.');
  }, [item, actor, commit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.tagName === 'INPUT' || t.tagName === 'SELECT' || (t.tagName === 'TEXTAREA' && !(t as HTMLTextAreaElement).readOnly) || t.isContentEditable;
      if (typing || e.ctrlKey || e.metaKey || e.altKey || helpOpen || declineOpen) return;
      const k = e.key;
      if (k === 'j' || k === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, queue.length - 1)); }
      else if (k === 'k' || k === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(s - 1, 0)); }
      else if (k === 's') { e.preventDefault(); redactSelection(); }
      else if (k === 'x') { e.preventDefault(); redactSuggested(); }
      else if (k === 'u' && item) { e.preventDefault(); void commit(clearRedactions(item), 'clear redactions', 'Redactions cleared.'); }
      else if (k === 'a') { e.preventDefault(); doApprove(); }
      else if (k === 'd') { e.preventDefault(); setReason(''); setDeclineOpen(true); }
      else if (k === '1' || k === '2') setActor(ACTORS[Number(k) - 1]);
      else if (k === '/') { e.preventDefault(); filterRef.current?.focus(); }
      else if (k === '?') { e.preventDefault(); setHelpOpen(true); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [queue.length, item, helpOpen, declineOpen, redactSelection, redactSuggested, doApprove, commit]);

  const decided = item && (item.status === 'published' || item.status === 'declined');
  const suggestions = item?.raw ? unredactedIdentifiers(item) : [];
  const preview = item?.raw ? redact(item.raw, item.redactions) : item?.publicText;

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3"><h1 className="text-xl font-bold">Review queue</h1><SampleDataLabel /></div>
        <div className="flex flex-wrap items-end gap-3">
          <div className="w-44"><Select label="Acting as" value={actor} onChange={(e) => setActor(e.target.value)} options={ACTORS.map((a) => ({ value: a, label: a }))} /></div>
          <Button variant="secondary" onClick={() => setHelpOpen(true)} aria-keyshortcuts="?"><Icon name="info" size={18} />Shortcuts</Button>
        </div>
      </div>
      <Notice tone="info" title="Prototype with sample data">There is no sign-in yet. Invite-only accounts with two-factor login arrive in the backend phase. Nothing here is saved.</Notice>

      <p className="my-3 flex flex-wrap gap-x-6 gap-y-1 text-sm" aria-label="Queue summary">
        <span><strong>{counts.open}</strong> open</span><span><strong>{counts.breached}</strong> past target</span><span><strong>{counts.second}</strong> waiting for a second reviewer</span>
        <span className="text-muted">Review target: {targetDays} days (internal, not promised to the public)</span>
      </p>
      <p role="status" aria-live="polite" className="mb-2 min-h-6 text-sm font-semibold text-accent">{msg}</p>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
        <section aria-label="Queue" className="min-w-0">
          <label className="mb-2 block text-sm font-semibold" htmlFor="qfilter">Filter queue (press /)</label>
          <input id="qfilter" ref={filterRef} value={filter} onChange={(e) => { setFilter(e.target.value); setSel(0); }} className="mb-2 min-h-tap w-full rounded-md border border-border-strong bg-surface px-3" placeholder="Reference or category" />
          <ul className="divide-y divide-border rounded-lg border border-border bg-surface">
            {queue.map((q, i) => {
              const sla = slaState(q.ageDays, targetDays);
              const done = q.status === 'published' || q.status === 'declined';
              return (
                <li key={q.ref}>
                  <button type="button" aria-current={i === sel ? 'true' : undefined} onClick={() => setSel(i)}
                    className={`flex w-full flex-col gap-1 p-3 text-left ${i === sel ? 'bg-accent-soft' : 'hover:bg-surface-2'}`}>
                    <span className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-sm font-semibold">{q.ref}</span>
                      <SeverityBadge level={q.severity as Severity} />
                    </span>
                    <span className="text-sm">{q.category}</span>
                    <span className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      {done ? <Badge tone={q.status === 'published' ? 'success' : 'neutral'}>{q.status === 'published' ? 'Published' : 'Declined'}</Badge> : (
                        <>
                          <Badge tone={slaUi[sla].tone}>{slaUi[sla].label}</Badge>
                          <span>Day {q.ageDays} of {targetDays}</span>
                          {needsTwoReviewers(q) ? <span>{q.approvals.length}/2 reviewers</span> : null}
                        </>
                      )}
                    </span>
                  </button>
                </li>
              );
            })}
            {queue.length === 0 ? <li className="p-4 text-sm text-muted">Nothing matches.</li> : null}
          </ul>
        </section>

        <section aria-label="Report" className="min-w-0">
          {!item ? null : (
            <div className="rounded-lg border border-border bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-mono text-lg font-bold">{item.ref}</h2>
                <SeverityBadge level={item.severity as Severity} />
                {item.clustered ? <Badge tone="warning">Part of a cluster</Badge> : null}
                {needsTwoReviewers(item) ? <Badge tone="info">Two reviewers needed</Badge> : <Badge>One reviewer</Badge>}
              </div>
              <p className="mt-1 text-sm text-muted">{item.category}. {officeBySlug(item.officeSlug)?.name}, {regionBySlug(item.stateSlug)?.name}. Received {item.ageDays} {item.ageDays === 1 ? 'day' : 'days'} ago.</p>
              {item.approvals.length > 0 ? <p className="mt-1 text-sm">Approved by: {item.approvals.join(', ')}</p> : null}

              {decided ? (
                <div className="mt-4">
                  <Notice tone={item.status === 'published' ? 'info' : 'warning'} title={item.status === 'published' ? 'Published' : 'Declined'}>
                    The raw text was deleted when this decision was made.{item.declineReason ? ` Reason: ${item.declineReason}` : ''}
                  </Notice>
                  {preview ? <><h3 className="mb-1 mt-4 text-sm font-bold">Published text</h3><p className="whitespace-pre-wrap rounded-md bg-surface-2 p-3">{preview}</p></> : null}
                </div>
              ) : (
                <>
                  <label htmlFor="raw" className="mb-1 mt-4 block text-sm font-bold">Report as received. Select text, then press S to redact it.</label>
                  <textarea id="raw" ref={rawRef} readOnly rows={6} value={item.raw ?? ''} className="w-full rounded-md border border-border-strong bg-surface-2 p-3 text-base" />

                  <h3 className="mb-1 mt-4 text-sm font-bold">Possible identifiers (suggestions only)</h3>
                  {suggestions.length === 0 ? <p className="text-sm text-muted">None left to review. Read the text yourself as well.</p> : (
                    <ul className="flex flex-col gap-2">
                      {suggestions.map((h) => (
                        <li key={h.start} className="flex flex-wrap items-center justify-between gap-2 rounded-md border-2 border-warning bg-warning-soft p-2 text-sm">
                          <span>Looks like {kindLabel[h.kind]}: <mark className="rounded-sm bg-surface px-1 font-mono text-ink">{h.text}</mark></span>
                          <Button variant="secondary" onClick={() => void commit(addRedaction(item, { start: h.start, end: h.end }), `redact ${h.kind}`, 'Redacted.')}>Redact</Button>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button variant="secondary" onClick={redactSelection}>Redact selection (S)</Button>
                    <Button variant="secondary" onClick={redactSuggested} disabled={suggestions.length === 0}>Redact all suggestions (X)</Button>
                    <Button variant="ghost" onClick={() => void commit(clearRedactions(item), 'clear redactions', 'Redactions cleared.')} disabled={item.redactions.length === 0}>Undo redactions (U)</Button>
                  </div>

                  <h3 className="mb-1 mt-4 text-sm font-bold">What will be published</h3>
                  <p className="whitespace-pre-wrap rounded-md border border-border bg-bg p-3" aria-live="polite">{preview}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Button onClick={doApprove}>{needsTwoReviewers(item) && item.approvals.length === 0 ? 'Approve, first reviewer (A)' : 'Approve (A)'}</Button>
                    <Button variant="danger" onClick={() => { setReason(''); setDeclineOpen(true); }}>Decline (D)</Button>
                    <span className="text-sm text-muted">Acting as {actor}</span>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="mt-4 rounded-lg border border-border bg-surface p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">Audit trail</h2>
              <Badge tone={intact ? 'success' : 'danger'}>{intact ? 'Chain intact' : 'Chain broken'}</Badge>
            </div>
            <p className="mt-1 text-xs text-muted">Each entry includes the one before it, so a change anywhere breaks the chain. Entries hold references, never report text.</p>
            {log.length === 0 ? <p className="mt-2 text-sm text-muted">No actions yet.</p> : (
              <ol className="mt-2 max-h-56 divide-y divide-border overflow-auto text-sm">
                {[...log].reverse().map((e) => (
                  <li key={e.seq} className="flex flex-wrap gap-x-3 py-1.5"><span className="font-mono text-xs text-muted">#{e.seq}</span><span>{e.actor}</span><span className="font-semibold">{e.action}</span><span className="font-mono">{e.subject}</span><span className="font-mono text-xs text-muted">{e.hash.slice(0, 10)}</span></li>
                ))}
              </ol>
            )}
          </div>
        </section>
      </div>

      <Dialog open={helpOpen} onClose={() => setHelpOpen(false)} title="Keyboard shortcuts" description="Shortcuts work when you are not typing in a field.">
        <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-sm">{shortcuts.map(([k, v]) => (<><dt key={k} className="font-mono font-bold">{k}</dt><dd key={v}>{v}</dd></>))}</dl>
      </Dialog>
      <Dialog open={declineOpen} onClose={() => setDeclineOpen(false)} title="Decline this report" description="The raw text is deleted when you decline. The reason goes in the desk record and must not contain personal details."
        actions={<><Button variant="secondary" onClick={() => setDeclineOpen(false)}>Cancel</Button><Button variant="danger" onClick={() => { if (item) { const r = decline(item, actor, reason); void commit(r, 'decline', 'Declined. The raw text was deleted.'); if (r.ok) setDeclineOpen(false); } }}>Decline</Button></>}>
        <Textarea label="Reason" value={reason} onChange={(e) => setReason(e.target.value)} rows={3} required hint="For example: too vague to publish." />
      </Dialog>
    </div>
  );
}
