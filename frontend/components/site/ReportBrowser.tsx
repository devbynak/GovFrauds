'use client';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { ReportCard, formatDate } from '@/components/site/ReportCard';
import { Badge, Button, EmptyState, SampleDataLabel, Select, SeverityBadge, Table, TBody, Td, Th, THead, Tr } from '@/components/ui';
import { activeFilterCount, applyFilters, paginate, parseFilters, toQuery, type Filters } from '@/lib/browse';
import { regionBySlug, regions } from '@/lib/geo';
import { officeBySlug, officeTypes } from '@/lib/offices';
import { categories } from '@/lib/report/draft';
import type { SampleReport } from '@/lib/sample';
import { severityScale } from '@/lib/theme';

/**
 * Browse and filter. All state is in the URL, so a filtered view can be shared and the Back
 * button works. Filtering happens in the browser on data the page already has, so the choices
 * are never sent to a server.
 */
export function ReportBrowser({ reports, sample }: { reports: SampleReport[]; sample: boolean }) {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  const f = useMemo(() => parseFilters(params), [params]);
  const result = useMemo(() => paginate(applyFilters(reports, f), f.page), [reports, f]);
  const href = (next: Partial<Filters>) => `${path}${toQuery({ ...f, page: 1, ...next })}`;
  const update = (next: Partial<Filters>) => router.replace(href(next), { scroll: false });
  const filterCount = activeFilterCount(f);

  return (
    <div>
      <form role="search" aria-label="Filter reports" className="rounded-lg border border-border bg-surface p-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Select label="State or union territory" value={f.state} onChange={(e) => update({ state: e.target.value })} placeholder="All" options={regions.map((r) => ({ value: r.slug, label: r.name }))} />
          <Select label="Kind of office" value={f.office} onChange={(e) => update({ office: e.target.value })} placeholder="All" options={officeTypes.map((o) => ({ value: o.slug, label: o.name }))} />
          <Select label="Category" value={f.category} onChange={(e) => update({ category: e.target.value })} placeholder="All" options={categories.map((c) => ({ value: c.value, label: c.value }))} />
          <Select label="Severity" value={f.severity} onChange={(e) => update({ severity: e.target.value })} placeholder="All" options={([1, 2, 3, 4] as const).map((l) => ({ value: String(l), label: severityScale[l].label }))} />
          <label className="flex flex-col gap-2 text-sm font-semibold">From date
            <input type="date" value={f.from} max={f.to || undefined} onChange={(e) => update({ from: e.target.value })} className="min-h-tap rounded-md border border-border-strong bg-surface px-3 text-base font-normal" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-semibold">To date
            <input type="date" value={f.to} min={f.from || undefined} onChange={(e) => update({ to: e.target.value })} className="min-h-tap rounded-md border border-border-strong bg-surface px-3 text-base font-normal" />
          </label>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p role="status" aria-live="polite" className="text-sm font-semibold text-ink">
            {result.total} {result.total === 1 ? 'report' : 'reports'}{filterCount ? ` match ${filterCount} ${filterCount === 1 ? 'filter' : 'filters'}` : ''}
            {sample ? <SampleDataLabel className="ml-2" /> : null}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            {filterCount ? <Button variant="ghost" onClick={() => router.replace(`${path}${toQuery({ view: f.view })}`, { scroll: false })}>Clear filters</Button> : null}
            <div role="group" aria-label="View" className="inline-flex overflow-hidden rounded-md border border-border-strong">
              {(['cards', 'table'] as const).map((v) => (
                <button key={v} type="button" aria-pressed={f.view === v} onClick={() => update({ view: v, page: f.page })}
                  className={`min-h-tap px-4 text-sm font-semibold ${f.view === v ? 'bg-accent text-on-accent' : 'bg-surface text-ink hover:bg-surface-2'}`}>
                  {v === 'cards' ? 'Cards' : 'Table'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>

      <div className="mt-6">
        {result.total === 0 ? (
          <EmptyState icon="search" title="No reports match these filters" description="Try removing a filter or widening the dates." action={<Button variant="secondary" onClick={() => router.replace(`${path}${toQuery({ view: f.view })}`, { scroll: false })}>Clear filters</Button>} />
        ) : f.view === 'cards' ? (
          <ul className="grid gap-4 md:grid-cols-2">
            {result.items.map((r) => (<li key={r.ref}><ReportCard report={r} sample={sample} /></li>))}
          </ul>
        ) : (
          <Table caption={`Published reports${sample ? ' (sample data)' : ''}, page ${result.page} of ${result.pages}`}>
            <THead><Tr><Th>Reference</Th><Th>Category</Th><Th>Severity</Th><Th>Office</Th><Th>State</Th><Th>Date</Th><Th>Status</Th></Tr></THead>
            <TBody>
              {result.items.map((r) => (
                <Tr key={r.ref}>
                  <Th scope="row" className="font-mono font-medium"><Link href={`/reports/${r.ref}`}>{r.ref}</Link></Th>
                  <Td>{r.category}</Td>
                  <Td><SeverityBadge level={r.severity} /></Td>
                  <Td>{officeBySlug(r.officeSlug)?.name}</Td>
                  <Td>{regionBySlug(r.stateSlug)?.name}</Td>
                  <Td className="whitespace-nowrap"><time dateTime={r.date}>{formatDate(r.date)}</time></Td>
                  <Td><Badge tone="warning">Allegation, not verified</Badge></Td>
                </Tr>
              ))}
            </TBody>
          </Table>
        )}
      </div>

      {result.pages > 1 ? (
        <nav aria-label="Pages" className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {result.page > 1 ? <Link href={href({ page: result.page - 1 })} scroll={false} className="inline-flex min-h-tap items-center rounded-md border border-border-strong px-4 font-semibold no-underline">Previous</Link> : null}
          {Array.from({ length: result.pages }, (_, i) => i + 1).map((n) => (
            <Link key={n} href={href({ page: n })} scroll={false} aria-current={n === result.page ? 'page' : undefined} aria-label={`Page ${n}`}
              className={`inline-flex min-h-tap min-w-tap items-center justify-center rounded-md border px-3 font-semibold no-underline ${n === result.page ? 'border-accent bg-accent text-on-accent' : 'border-border-strong text-ink'}`}>{n}</Link>
          ))}
          {result.page < result.pages ? <Link href={href({ page: result.page + 1 })} scroll={false} className="inline-flex min-h-tap items-center rounded-md border border-border-strong px-4 font-semibold no-underline">Next</Link> : null}
        </nav>
      ) : null}
    </div>
  );
}
