import { PageHeader } from '@/components/site/PageHeader';
import { EmbedCode } from '@/components/site/EmbedCode';
import { BarChart, ChartFrame, EmptyState } from '@/components/ui';
import { demoData, siteUrl } from '@/lib/config';
import { datasets } from '@/lib/charts';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/dashboard');

export default function Page() {
  const sets = datasets();
  if (sets.length === 0) {
    return (
      <>
        <PageHeader title="Dashboard" lead="Patterns across published reports." />
        <EmptyState icon="search" title="Nothing to chart yet" description="Charts appear once real reports have been reviewed and published." />
      </>
    );
  }
  return (
    <>
      <PageHeader title="Dashboard" lead="Patterns across published reports. Counts show what was reported, not how common corruption is." />
      <div className="grid gap-6 lg:grid-cols-2">
        {sets.map((d) => (
          <div key={d.id}>
            <ChartFrame
              title={d.title}
              summary={d.summary}
              sample={demoData}
              source={demoData ? 'Source: made-up sample data.' : 'Source: published reports. Allegations, not findings.'}
              csv={{ headers: ['Label', 'Published reports'], rows: d.rows.map((r) => [r.label, r.value]), filename: `${d.filename}.csv` }}
              png={{ rows: d.rows, filename: `${d.filename}.png` }}
            >
              <BarChart label={d.title} series={[{ name: 'Published reports', color: 1, pattern: 'solid' }]} data={d.rows.map((r) => ({ label: r.label, values: [r.value] }))} />
            </ChartFrame>
            <EmbedCode src={`${siteUrl}/embed/chart/${d.id}`} title={d.title} />
          </div>
        ))}
      </div>
    </>
  );
}
