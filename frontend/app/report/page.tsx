import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { PendingNotice } from '@/components/site/Notice';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/report');

const steps = [
  ['Where', 'Which state and which kind of office.'],
  ['What happened', 'In your own words, without names or numbers that identify anyone.'],
  ['Details and evidence', 'When it happened, and photos or documents if you have them. Hidden data in files is removed.'],
  ['Review and send', 'Read it once more, then send. There is no receipt, on purpose.'],
];

/** Placeholder until the Phase C report flow. Honest: the form is not open. */
export default function ReportPage() {
  return (
    <>
      <PageHeader title="Report anonymously" lead="You will not be asked for your name, phone number, email or any login." />
      <div className="max-w-3xl">
        <PendingNotice>
          The reporting form is not open yet. This service is a prototype, so please do not send real reports.
          Read <Link href="/safety">how to stay safe when you report</Link> while you wait.
        </PendingNotice>
        <h2 className="mb-4 mt-10 text-2xl font-semibold">What it will ask, in four short steps</h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <Card className="h-full">
                <CardTitle>{i + 1}. {t}</CardTitle>
                <CardBody>{d}</CardBody>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
