import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/faq');

const faqs: { q: string; a: string }[] = [
  { q: 'Do I need to give my name or make an account?', a: 'No. You are never asked for a name, phone number, email or login.' },
  { q: 'Will I get a receipt or a reference number?', a: 'No, on purpose. A receipt is something that could be found on your phone or in your messages and used to link you to a report. It also means we cannot update you, so please do not wait for a reply.' },
  { q: 'Is a report proof that something happened?', a: 'No. Every published report is an allegation, not a finding. Reviewers check that a report is specific and safe to publish. They do not investigate it.' },
  { q: 'Who reads my report?', a: 'Trained reviewers at the desk. Serious or related reports need a second reviewer. They see what you wrote, not who you are, because we do not have that.' },
  { q: 'What happens to photos and documents?', a: 'The service is designed to remove hidden data (place, time, device, author) from uploads and to keep files in private storage. Please still read the advice on the safety page.' },
  { q: 'How long does review take?', a: 'It depends on how many reports are waiting. Once the service is live this site will show the current figure. We will not promise a fixed time.' },
  { q: 'What if I am in danger right now?', a: 'Call 112. This service is not an emergency service.' },
  { q: 'Can I report an individual?', a: 'You can describe what a person at an office did in their role. Reviewers remove private details such as phone numbers, home addresses and ID numbers.' },
  { q: 'Does this replace an official complaint?', a: 'No. Official bodies such as the Central Vigilance Commission, state Lokayuktas and anti-corruption bureaus can investigate, which we cannot. They may ask for your name.' },
  { q: 'Is anything stored on my phone or computer?', a: 'No cookies, no local storage and no tracking. What you type stays in the page memory only and disappears when you leave.' },
];

export default function Page() {
  return (
    <>
      <PageHeader title="Questions and answers" lead="Short, plain answers. More detail is on the pages linked at the end." />
      <div className="max-w-3xl">
        <div className="flex flex-col divide-y divide-border rounded-lg border border-border bg-surface">
          {faqs.map((f) => (
            <details key={f.q} className="group p-5">
              <summary className="flex min-h-tap cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold">
                <span>{f.q}</span>
                <span aria-hidden className="text-2xl text-accent group-open:rotate-45 motion-safe:transition-transform">+</span>
              </summary>
              <p className="mt-2 text-base text-muted">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8">Read <Link href="/how-it-works">how it works</Link>, <Link href="/safety">how to stay safe</Link> and <Link href="/trust">what is and is not live</Link>.</p>
      </div>
    </>
  );
}
