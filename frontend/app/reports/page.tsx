import { PageHeader } from '@/components/site/PageHeader';
import { ReportCard } from '@/components/site/ReportCard';
import { EmptyState } from '@/components/ui/EmptyState';
import { Notice } from '@/components/site/Notice';
import { metaFor } from '@/lib/seo';
import { publishedReports } from '@/lib/sample';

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
        <ul className="grid gap-4 md:grid-cols-2">
          {reports.map((r) => (<li key={r.ref}><ReportCard report={r} /></li>))}
        </ul>
      )}
      <p className="mt-6 text-sm text-muted">Filters, table view and pagination are built in Phase C.</p>
    </>
  );
}
