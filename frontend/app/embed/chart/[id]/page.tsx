import { notFound } from 'next/navigation';
import { BarChart, ChartFrame } from '@/components/ui';
import { demoData, siteUrl } from '@/lib/config';
import { datasetById, datasets } from '@/lib/charts';

export const dynamicParams = false;
export const generateStaticParams = () => datasets().map((d) => ({ id: d.id }));

export default function Page({ params }: { params: { id: string } }) {
  const d = datasetById(params.id);
  if (!d) notFound();
  return (
    <ChartFrame
      title={d.title}
      summary={d.summary}
      sample={demoData}
      source={`${demoData ? 'Made-up sample data. ' : ''}Reports are allegations, not findings. Source: ${siteUrl}`}
      csv={{ headers: ['Label', 'Published reports'], rows: d.rows.map((r) => [r.label, r.value]), filename: `${d.filename}.csv` }}
    >
      <BarChart label={d.title} series={[{ name: 'Published reports', color: 1, pattern: 'solid' }]} data={d.rows.map((r) => ({ label: r.label, values: [r.value] }))} />
    </ChartFrame>
  );
}
