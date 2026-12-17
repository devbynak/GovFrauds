import Link from 'next/link';
import { ReportFlow } from '@/components/report/ReportFlow';
import { PageHeader } from '@/components/site/PageHeader';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/report');

export default function ReportPage() {
  return (
    <>
      <PageHeader title="Report anonymously" lead="You will not be asked for your name, phone number, email or any login.">
        <p className="mt-3 text-sm text-muted">New here? Read <Link href="/safety">how to stay safe</Link> first. The Leave quickly button at the top is always one tap away.</p>
      </PageHeader>
      <ReportFlow />
    </>
  );
}
