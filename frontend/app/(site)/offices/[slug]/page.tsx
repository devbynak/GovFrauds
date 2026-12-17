import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PageHeader } from '@/components/site/PageHeader';
import { ReportCard } from '@/components/site/ReportCard';
import { EmptyState } from '@/components/ui';
import { demoData } from '@/lib/config';
import { officeBySlug, officeTypes } from '@/lib/offices';
import { publishedReports } from '@/lib/sample';
import { pageMetadata } from '@/lib/seo';

export const dynamicParams = false;
export const generateStaticParams = () => officeTypes.map((o) => ({ slug: o.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const o = officeBySlug(params.slug);
  if (!o) return {};
  return pageMetadata({ path: `/offices/${o.slug}`, title: `${o.name}: published reports`, description: o.blurb, index: !demoData });
}

export default function Page({ params }: { params: { slug: string } }) {
  const o = officeBySlug(params.slug);
  if (!o) notFound();
  const reports = publishedReports().filter((r) => r.officeSlug === o.slug);
  return (
    <>
      <p className="mb-4 text-sm"><Link href="/dashboard">Dashboard</Link></p>
      <PageHeader title={o.name} lead={o.blurb} />
      {reports.length === 0 ? (
        <EmptyState icon="search" title="No published reports for this office type yet" />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">{reports.map((r) => (<li key={r.ref}><ReportCard report={r} sample={demoData} /></li>))}</ul>
      )}
    </>
  );
}
