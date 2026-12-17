import { Suspense } from 'react';
import { Notice } from '@/components/site/Notice';
import { PageHeader } from '@/components/site/PageHeader';
import { ReportBrowser } from '@/components/site/ReportBrowser';
import { EmptyState, Skeleton } from '@/components/ui';
import { demoData } from '@/lib/config';
import { publishedReports } from '@/lib/sample';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/reports');

export default function Page() {
  const reports = publishedReports();
  return (
    <>
      <PageHeader title="Published reports" lead="Every report here is an allegation that a reviewer judged specific and safe to publish. It has not been investigated." />
      <div className="mb-6 max-w-3xl"><Notice tone="warning" title="Allegations, not findings">A published report is what one person says happened. It is not proof.</Notice></div>
      {reports.length === 0 ? (
        <EmptyState icon="search" title="No reports have been published yet" description="When real reports are reviewed and published they will appear here." />
      ) : (
        <Suspense fallback={<div aria-busy="true" aria-label="Loading reports" className="flex flex-col gap-4"><Skeleton className="h-40" /><Skeleton className="h-32" /><Skeleton className="h-32" /></div>}>
          <ReportBrowser reports={reports} sample={demoData} />
        </Suspense>
      )}
    </>
  );
}
