import { PageHeader } from '@/components/site/PageHeader';
import { BarChart, Badge, ChartFrame, EmptyState, SampleDataLabel } from '@/components/ui';
import { demoData } from '@/lib/config';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/resolutions');

interface Resolution {
  id: string; date: string; title: string; what: string;
  before: { label: string; value: number }[]; after: { label: string; value: number }[];
  /** A public source. Required for real entries. Sample entries have none and say so. */
  source: { label: string; href: string | null };
}

/** SAMPLE ONLY. Shown while DEMO_DATA is on so the layout can be reviewed. A real entry needs a public source link. */
const sample: Resolution[] = [
  { id: 'r1', date: '2026-12-01', title: 'A sample licensing office changed its slot system', what: 'After repeated reports, the (fictional) office published test slots online in order of application.',
    before: [{ label: 'Reports in the quarter before', value: 9 }], after: [{ label: 'Reports in the quarter after', value: 2 }],
    source: { label: 'Sample entry, no source', href: null } },
];

export default function Page() {
  const items = demoData ? sample : [];
  return (
    <>
      <PageHeader title="Resolutions" lead="Cases where an office changed or an authority acted. Each one links to a public source, so you can check it yourself." />
      {items.length === 0 ? (
        <EmptyState icon="check" title="No resolutions recorded yet" description="A resolution is added only when there is a public source we can link to." />
      ) : (
        <ol className="relative max-w-4xl border-l-4 border-border pl-6 md:pl-10">
          {items.map((r) => (
            <li key={r.id} className="relative pb-10">
              <span aria-hidden className="absolute -left-[34px] top-1.5 h-5 w-5 rounded-full border-4 border-accent bg-bg md:-left-[50px]" />
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <time dateTime={r.date} className="text-sm font-semibold text-muted">{new Date(`${r.date}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time>
                {demoData ? <SampleDataLabel /> : null}
                <Badge tone="success">Change recorded</Badge>
              </div>
              <h2 className="text-2xl font-semibold">{r.title}</h2>
              <p className="mt-2 max-w-prose text-muted">{r.what}</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <ChartFrame title="Before" summary="Published reports about this office." sample={demoData}><BarChart label="Before" series={[{ name: 'Reports', color: 2, pattern: 'diagonal' }]} data={r.before.map((b) => ({ label: b.label, values: [b.value] }))} /></ChartFrame>
                <ChartFrame title="After" summary="Published reports about this office." sample={demoData}><BarChart label="After" series={[{ name: 'Reports', color: 1, pattern: 'solid' }]} data={r.after.map((b) => ({ label: b.label, values: [b.value] }))} /></ChartFrame>
              </div>
              <p className="mt-3 text-sm">Source: {r.source.href ? <a href={r.source.href} rel="noopener noreferrer">{r.source.label}</a> : <span className="text-muted">{r.source.label}</span>}</p>
              <p className="mt-1 text-xs text-muted">Fewer reports can mean a real change or fewer people reporting. We do not claim cause.</p>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
