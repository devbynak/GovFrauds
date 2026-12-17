import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { PendingNotice } from '@/components/site/Notice';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/how-it-works');

const steps = [
  { t: '1. You report, privately', d: 'Four short questions. No account, no name, no phone number. We do not store your network address or device details, and the form gives you no receipt, so nothing links a report back to you.' },
  { t: '2. People review it', d: 'A trained reviewer reads the report, removes anything that could identify you or a private person, and checks it is specific enough to publish. Serious or related reports need a second reviewer.' },
  { t: '3. We publish it as an allegation', d: 'Reviewed reports appear as allegations, not findings. Patterns across many reports are shared in aggregate with newsrooms and researchers. Raw submissions and anything about the reporter never leave the desk.' },
];

export default function Page() {
  return (
    <>
      <PageHeader title="How it works" lead="From a private report to a reviewed, published allegation." />
      <div className="max-w-3xl">
        <PendingNotice>This describes how the service is designed to work. It is a prototype and none of it is live yet.</PendingNotice>
        <ol className="mt-8 flex flex-col gap-4">
          {steps.map((s) => (
            <li key={s.t}><Card><CardTitle>{s.t}</CardTitle><CardBody>{s.d}</CardBody></Card></li>
          ))}
        </ol>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">How long does review take?</h2>
        <p>We will show the current review time here, worked out from how many reports are waiting. We do not promise a fixed time we cannot keep.</p>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">What we never collect</h2>
        <ul className="list-disc pl-6">
          <li className="mt-2">Your name, phone number or email</li>
          <li className="mt-2">Your network address or device details</li>
          <li className="mt-2">Cookies, analytics or anything loaded from other websites</li>
        </ul>
        <p className="mt-6">More on <Link href="/safety">staying safe</Link>, the <Link href="/faq">common questions</Link> and <Link href="/trust">what is and is not live</Link>.</p>
      </div>
    </>
  );
}
