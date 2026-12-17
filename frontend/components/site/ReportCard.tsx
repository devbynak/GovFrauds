import Link from 'next/link';
import { Badge, SampleDataLabel, SeverityBadge } from '@/components/ui';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { officeBySlug } from '@/lib/offices';
import { regionBySlug } from '@/lib/geo';
import type { SampleReport } from '@/lib/sample';

export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** `sample` comes from the server (DEMO_DATA is not visible in the browser bundle). */
export function ReportCard({ report, sample }: { report: SampleReport; sample: boolean }) {
  const state = regionBySlug(report.stateSlug)?.name;
  const office = officeBySlug(report.officeSlug)?.name;
  return (
    <Card>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        {sample ? <SampleDataLabel /> : null}
        <Badge tone="warning">Allegation, not verified</Badge>
        <SeverityBadge level={report.severity} />
      </div>
      <CardTitle>
        <Link href={`/reports/${report.ref}`} className="text-ink no-underline hover:underline">{report.category}</Link>
      </CardTitle>
      <CardBody>{report.summary}</CardBody>
      <p className="mt-4 text-sm text-muted">
        {office}, {state}. <time dateTime={report.date}>{formatDate(report.date)}</time>. <span className="font-mono whitespace-nowrap">{report.ref}</span>
      </p>
    </Card>
  );
}
