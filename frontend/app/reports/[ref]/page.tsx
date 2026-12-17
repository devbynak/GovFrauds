import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { formatDate } from '@/components/site/ReportCard';
import { Notice } from '@/components/site/Notice';
import { Badge, SampleDataLabel, SeverityBadge } from '@/components/ui';
import { demoData } from '@/lib/config';
import { regionBySlug } from '@/lib/geo';
import { officeBySlug } from '@/lib/offices';
import { allSampleRefs, reportByRef } from '@/lib/sample';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => (demoData ? allSampleRefs().map((ref) => ({ ref })) : []);

/** Report pages are never indexed while they hold sample data. */
export function generateMetadata({ params }: { params: { ref: string } }): Metadata {
  const r = reportByRef(params.ref);
  if (!r) return {};
  return pageMetadata({ path: `/reports/${r.ref}`, title: `${r.category}: allegation`, description: r.summary, index: !demoData });
}

export default function Page({ params }: { params: { ref: string } }) {
  const r = reportByRef(params.ref);
  if (!r) notFound();
  const state = regionBySlug(r.stateSlug);
  const office = officeBySlug(r.officeSlug);
  return (
    <article className="max-w-3xl">
      <p className="mb-4 text-sm"><Link href="/reports">All reports</Link></p>
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {demoData ? <SampleDataLabel /> : null}
        <Badge tone="warning">Allegation, not verified</Badge>
        <SeverityBadge level={r.severity} />
      </div>
      <PageHeader title={r.category} lead={r.summary} />
      <dl className="grid max-w-md grid-cols-[8rem_1fr] gap-y-3 text-base">
        <dt className="font-semibold">Reference</dt><dd className="font-mono">{r.ref}</dd>
        <dt className="font-semibold">Office</dt><dd>{office?.name}</dd>
        <dt className="font-semibold">State</dt><dd>{state?.name}</dd>
        <dt className="font-semibold">Date</dt><dd><time dateTime={r.date}>{formatDate(r.date)}</time></dd>
      </dl>
      <div className="mt-8"><Notice tone="warning" title="This is an allegation">Nobody has checked whether it is true. The person who wrote it cannot be contacted.</Notice></div>
    </article>
  );
}
