import { PageHeader } from '@/components/site/PageHeader';
import { BarChart, ChartFrame, EmptyState, type ChartSeries } from '@/components/ui';
import { demoData } from '@/lib/config';
import { officeBySlug } from '@/lib/offices';
import { countBy, publishedReports } from '@/lib/sample';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/dashboard');

const series: ChartSeries[] = [{ name: 'Published reports', color: 1, pattern: 'solid' }];

export default function Page() {
  if (publishedReports().length === 0) {
    return (
      <>
        <PageHeader title="Dashboard" lead="Patterns across published reports." />
        <EmptyState icon="search" title="Nothing to chart yet" description="Charts appear once real reports have been reviewed and published." />
      </>
    );
  }
  const byOffice = countBy('officeSlug', (s) => officeBySlug(s)?.name ?? s);
  const byCategory = countBy('category', (s) => s);
  return (
    <>
      <PageHeader title="Dashboard" lead="Patterns across published reports. Counts show what was reported, not how common corruption is." />
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartFrame
          title="Reports by office type"
          summary={`${byOffice[0].label} has the most published reports.`}
          sample={demoData}
          source={demoData ? 'Source: made-up sample data.' : 'Source: published reports.'}
          csv={{ headers: ['Office type', 'Published reports'], rows: byOffice.map((c) => [c.label, c.count]), filename: 'reports-by-office-type.csv' }}
        >
          <BarChart label="Reports by office type" series={series} data={byOffice.map((c) => ({ label: c.label, values: [c.count] }))} />
        </ChartFrame>
        <ChartFrame
          title="Reports by category"
          summary={`${byCategory[0].label} is the most common category.`}
          sample={demoData}
          source={demoData ? 'Source: made-up sample data.' : 'Source: published reports.'}
          csv={{ headers: ['Category', 'Published reports'], rows: byCategory.map((c) => [c.label, c.count]), filename: 'reports-by-category.csv' }}
        >
          <BarChart label="Reports by category" series={series} data={byCategory.map((c) => ({ label: c.label, values: [c.count] }))} />
        </ChartFrame>
      </div>
      <p className="mt-6 text-sm text-muted">PNG download, embeds and more charts are built in Phase C.</p>
    </>
  );
}
