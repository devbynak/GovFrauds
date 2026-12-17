'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Notice } from '@/components/site/Notice';
import { Button, Card, Combobox, Icon, Input, RadioGroup, Stepper, Textarea } from '@/components/ui';
import { intakeOpen } from '@/lib/config';
import { regionBySlug, regions } from '@/lib/geo';
import { warningsFor } from '@/lib/identifiers';
import { officeBySlug, officeTypes } from '@/lib/offices';
import {
  categories, emptyDraft, questions, steps, TEXT_MAX, validate, validateFile,
  type EvidenceFile, type QuestionId, type ReportDraft,
} from '@/lib/report/draft';
import { stripImageMetadata } from '@/lib/report/image';
import { sendOnce } from '@/lib/report/submit';

type Phase = 'form' | 'sending' | 'queued' | 'done' | 'failed';
const stateOptions = regions.map((r) => ({ value: r.slug, label: r.name }));

function useOnline() {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const sync = () => setOnline(navigator.onLine);
    sync();
    window.addEventListener('online', sync);
    window.addEventListener('offline', sync);
    return () => { window.removeEventListener('online', sync); window.removeEventListener('offline', sync); };
  }, []);
  return online;
}

/**
 * The report form. Everything lives in this component's memory: no cookies, no storage, no
 * network until the final send. Leaving the page (or the Leave quickly button) erases it.
 */
export function ReportFlow() {
  const [draft, setDraft] = useState<ReportDraft>(emptyDraft);
  const [idx, setIdx] = useState(0);
  const [showError, setShowError] = useState(false);
  const [phase, setPhase] = useState<Phase>('form');
  const [fileMsg, setFileMsg] = useState<string | null>(null);
  const [busyFiles, setBusyFiles] = useState(false);
  const online = useOnline();
  const [today] = useState(() => new Date().toISOString().slice(0, 10));
  const heading = useRef<HTMLHeadingElement>(null);
  const filesRef = useRef<EvidenceFile[]>([]);
  filesRef.current = draft.files;

  const q = questions[idx];
  const set = <K extends keyof ReportDraft>(k: K, v: ReportDraft[K]) => { setDraft((d) => ({ ...d, [k]: v })); setShowError(false); };
  const error = showError ? validate(q.id, draft, today) : null;
  const textWarnings = useMemo(() => warningsFor(draft.text), [draft.text]);
  const nameWarnings = useMemo(() => warningsFor(draft.officeName), [draft.officeName]);

  useEffect(() => { if (idx > 0) heading.current?.focus(); }, [idx]);
  useEffect(() => () => filesRef.current.forEach((f) => URL.revokeObjectURL(f.previewUrl)), []);

  const go = (to: number) => { setShowError(false); setIdx(Math.min(Math.max(to, 0), questions.length - 1)); };
  const next = () => {
    if (validate(q.id, draft, today)) { setShowError(true); return; }
    go(idx + 1);
  };

  const clearAll = useCallback(() => {
    filesRef.current.forEach((f) => URL.revokeObjectURL(f.previewUrl));
    setDraft(emptyDraft);
  }, []);

  /* Sending, with automatic retry while the page stays open (offline tolerance, memory only). */
  const attempts = useRef(0);
  const attempt = useCallback(async (d: ReportDraft) => {
    const r = await sendOnce(d);
    if (r === 'sent') { clearAll(); setPhase('done'); }
    else if (r === 'retry' && attempts.current < 8) { attempts.current += 1; setPhase('queued'); }
    else setPhase('failed');
  }, [clearAll]);

  const send = () => {
    if (!intakeOpen) { clearAll(); setPhase('done'); return; }
    attempts.current = 0;
    setPhase('sending');
    void attempt(draft);
  };

  useEffect(() => {
    if (phase !== 'queued') return;
    const retry = () => { if (navigator.onLine) void attempt(draft); };
    window.addEventListener('online', retry);
    const t = setInterval(retry, 20000);
    return () => { window.removeEventListener('online', retry); clearInterval(t); };
  }, [phase, draft, attempt]);

  const addFiles = async (list: FileList | null) => {
    if (!list) return;
    setFileMsg(null);
    setBusyFiles(true);
    let count = draft.files.length;
    const added: EvidenceFile[] = [];
    for (const file of Array.from(list)) {
      const problem = validateFile(file, count);
      if (problem) { setFileMsg(problem); continue; }
      try {
        const blob = await stripImageMetadata(file);
        added.push({ id: crypto.randomUUID(), name: `Photo ${count + 1}`, blob, previewUrl: URL.createObjectURL(blob) });
        count += 1;
      } catch { setFileMsg('This browser could not clean that photo, so it was not added.'); }
    }
    setDraft((d) => ({ ...d, files: [...d.files, ...added] }));
    setBusyFiles(false);
  };
  const removeFile = (id: string) => {
    const f = draft.files.find((x) => x.id === id);
    if (f) URL.revokeObjectURL(f.previewUrl);
    setDraft((d) => ({ ...d, files: d.files.filter((x) => x.id !== id) }));
  };

  /* ---------- confirmation ---------- */
  if (phase === 'done') {
    return (
      <Card className="max-w-2xl">
        <h2 ref={heading} tabIndex={-1} className="text-2xl font-semibold outline-none">
          {intakeOpen ? 'Your report was sent' : 'Preview: this is what you will see after sending'}
        </h2>
        {!intakeOpen ? <div className="mt-4"><Notice tone="warning" title="Nothing was sent or kept">This is a prototype. The form did not contact any server and your answers have been erased from this page.</Notice></div> : null}
        <div className="mt-4 flex flex-col gap-3 text-base">
          <p><strong>There is no receipt and no reference number. That is on purpose.</strong> A receipt could be found on your phone and used to link you to this report.</p>
          <p>A reviewer will read it. Please do not wait for a reply, because we cannot contact you. If it is published it will be shown as an allegation, not a finding.</p>
          <p>Now close this page. Clearing your browser history for this visit is a good idea. See <a href="/safety">how to stay safe</a>.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={() => { setPhase('form'); setIdx(0); }}>Start another report</Button>
        </div>
      </Card>
    );
  }

  const optionalEmpty = q.optional && (
    (q.id === 'officeName' && !draft.officeName) || (q.id === 'when' && !draft.when) || (q.id === 'evidence' && draft.files.length === 0)
  );

  const body = (id: QuestionId) => {
    switch (id) {
      case 'state':
        return <Combobox label="State or union territory" hint="Type to filter the list." options={stateOptions} value={draft.state} onChange={(v) => set('state', v)} placeholder="Start typing, for example Kerala" error={error} required />;
      case 'office':
        return <RadioGroup legend={q.title} options={officeTypes.map((o) => ({ value: o.slug, label: o.name, description: o.blurb }))} value={draft.office} onChange={(v) => set('office', v)} error={error} />;
      case 'officeName':
        return (
          <>
            <Input label="Office or place" hint="For example the name of the office or the town. Not the name of a person." value={draft.officeName} onChange={(e) => set('officeName', e.target.value)} error={error} maxLength={120} autoComplete="off" />
            <Warnings items={nameWarnings} />
          </>
        );
      case 'category':
        return <RadioGroup legend={q.title} options={categories.map((c) => ({ value: c.value, label: c.value, description: c.description }))} value={draft.category} onChange={(v) => set('category', v)} error={error} />;
      case 'text':
        return (
          <>
            <Textarea label="What happened" hint="Say what happened, where and roughly when. Do not write names, phone numbers or ID numbers." value={draft.text} onChange={(e) => set('text', e.target.value)} error={error} showCount maxLength={TEXT_MAX} rows={8} required />
            <Warnings items={textWarnings} />
          </>
        );
      case 'when':
        return <Input type="date" label="Approximate date" hint="A guess is fine. Skip it if you are not sure." value={draft.when} max={today} onChange={(e) => set('when', e.target.value)} error={error} />;
      case 'evidence':
        return (
          <div className="flex flex-col gap-3">
            <Notice title="Hidden data is removed from photos">
              Photos carry hidden data such as the place, time and phone model. This page removes it in your browser before anything is sent. Documents are not accepted yet.
            </Notice>
            <label className="inline-flex min-h-tap w-fit cursor-pointer items-center gap-2 rounded-md border border-border-strong bg-surface px-4 text-sm font-semibold hover:bg-surface-2 has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]">
              <Icon name="upload" size={18} />
              Choose photos
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple className="sr-only" onChange={(e) => { void addFiles(e.target.files); e.target.value = ''; }} />
            </label>
            {busyFiles ? <p role="status" className="text-sm text-muted">Cleaning photo, please wait.</p> : null}
            {fileMsg ? <p role="alert" className="text-sm font-medium text-danger">{fileMsg}</p> : null}
            {draft.files.length > 0 ? (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {draft.files.map((f) => (
                  <li key={f.id} className="rounded-md border border-border bg-surface p-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={f.previewUrl} alt={`${f.name}, preview`} className="aspect-square w-full rounded-sm object-cover" />
                    <Button variant="ghost" className="mt-1 w-full text-xs" onClick={() => removeFile(f.id)} aria-label={`Remove ${f.name}`}>Remove</Button>
                  </li>
                ))}
              </ul>
            ) : null}
            <p className="text-sm text-muted">Do not photograph faces or ID cards. Crop out names.</p>
          </div>
        );
      case 'review':
        return <Review draft={draft} warnings={[...nameWarnings, ...textWarnings]} onEdit={(qid) => go(questions.findIndex((x) => x.id === qid))} />;
    }
  };

  return (
    <div className="max-w-2xl">
      <Stepper steps={steps} current={q.step} label="Report progress" />
      <p className="mt-3 text-sm text-muted" aria-live="polite">Question {idx + 1} of {questions.length}</p>

      {!online ? (
        <div className="mt-4"><Notice tone="warning" title="You are offline">Your answers are kept in this page only. Do not close it. You can finish and send when you are back online.</Notice></div>
      ) : null}
      {!intakeOpen ? (
        <div className="mt-4"><Notice tone="info" title="Prototype: nothing is sent">You can try every step. Nothing leaves your browser and nothing is kept.</Notice></div>
      ) : null}

      <form className="mt-6" noValidate onSubmit={(e) => { e.preventDefault(); if (q.id === 'review') send(); else next(); }}>
        <h2 ref={heading} tabIndex={-1} className="mb-5 font-serif text-3xl font-semibold text-ink outline-none">{q.title}</h2>
        {body(q.id)}

        {phase === 'queued' ? <div className="mt-4"><Notice tone="warning" title="Waiting for a connection">We will send it automatically when you are online. Keep this page open.</Notice></div> : null}
        {phase === 'failed' ? <div className="mt-4"><Notice tone="danger" title="It could not be sent">Nothing was saved. Check your connection and try again. Your answers are still in this page.</Notice></div> : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {idx > 0 ? <Button variant="secondary" onClick={() => go(idx - 1)} disabled={phase === 'sending'}>Back</Button> : null}
          {q.id === 'review' ? (
            <Button type="submit" size="lg" loading={phase === 'sending'} disabled={phase === 'queued'}>{intakeOpen ? 'Send report' : 'Preview sending'}</Button>
          ) : (
            <Button type="submit" size="lg" disabled={busyFiles}>{optionalEmpty ? 'Skip' : 'Next'}</Button>
          )}
        </div>
      </form>
      <p className="mt-6 text-sm text-muted">Your answers stay in this page only. Closing it erases them.</p>
    </div>
  );
}

function Warnings({ items }: { items: string[] }) {
  return (
    <div role="status" aria-live="polite" className="mt-3 flex flex-col gap-2">
      {items.map((w) => (
        <p key={w} className="flex items-start gap-2 rounded-md border-2 border-warning bg-warning-soft p-3 text-sm font-medium text-ink">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0 text-warning" />{w}
        </p>
      ))}
    </div>
  );
}

function Review({ draft, warnings, onEdit }: { draft: ReportDraft; warnings: string[]; onEdit: (q: QuestionId) => void }) {
  const rows: [QuestionId, string, string][] = [
    ['state', 'State', regionBySlug(draft.state ?? '')?.name ?? ''],
    ['office', 'Kind of office', officeBySlug(draft.office)?.name ?? ''],
    ['officeName', 'Office or place', draft.officeName || 'Not given'],
    ['category', 'What best describes it', draft.category],
    ['when', 'Approximate date', draft.when || 'Not given'],
    ['evidence', 'Photos', draft.files.length ? `${draft.files.length} added` : 'None'],
  ];
  return (
    <div className="flex flex-col gap-4">
      <Warnings items={warnings} />
      <dl className="divide-y divide-border rounded-lg border border-border bg-surface">
        {rows.map(([qid, label, value]) => (
          <div key={qid} className="flex items-center justify-between gap-3 p-3">
            <div><dt className="text-sm text-muted">{label}</dt><dd className="font-semibold text-ink">{value}</dd></div>
            <Button variant="ghost" onClick={() => onEdit(qid)} aria-label={`Change ${label}`}>Change</Button>
          </div>
        ))}
        <div className="p-3">
          <div className="flex items-center justify-between gap-3"><dt className="text-sm text-muted">What happened</dt><Button variant="ghost" onClick={() => onEdit('text')} aria-label="Change what happened">Change</Button></div>
          <dd className="mt-1 whitespace-pre-wrap text-ink">{draft.text}</dd>
        </div>
      </dl>
      <Notice title="Before you send">
        Your report is an allegation, not a finding. You will get no receipt and no reply. Sending cannot be undone.
      </Notice>
    </div>
  );
}
