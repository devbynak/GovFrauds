import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { ReportCard } from '@/components/site/ReportCard';
import { EmptyState } from '@/components/ui';
import { demoData } from '@/lib/config';
import { regionBySlug, regions } from '@/lib/geo';
import { publishedReports } from '@/lib/sample';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => regions.map((r) => ({ slug: r.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const r = regionBySlug(params.slug);
  if (!r) return {};
  return pageMetadata({ path: `/states/${r.slug}`, title: `${r.name}: published reports`, description: `Published reports from ${r.name}, shown as allegations and not as findings.`, index: !demoData });
}

export default function Page({ params }: { params: { slug: string } }) {
  const r = regionBySlug(params.slug);
  if (!r) notFound();
  const reports = publishedReports().filter((x) => x.stateSlug === r.slug);
  return (
    <>
      <p className="mb-4 text-sm"><Link href="/map">Map</Link></p>
      <PageHeader title={r.name} lead={`Published reports from ${r.name}, shown as allegations and not as findings.`} />
      {reports.length === 0 ? (
        <EmptyState icon="search" title={`No published reports from ${r.name} yet`} />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">{reports.map((x) => (<li key={x.ref}><ReportCard report={x} sample={demoData} /></li>))}</ul>
      )}
    </>
  );
}
