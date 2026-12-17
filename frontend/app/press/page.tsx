import { PageHeader } from '@/components/site/PageHeader';
import { PendingNotice } from '@/components/site/Notice';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/press');

const items = [
  ['Data downloads', 'CSV and JSON of published reports, with a data dictionary and the date it was produced.'],
  ['Chart embeds', 'Charts that can be embedded on a newsroom page, with the "Sample data" label until real reports exist.'],
  ['Researcher access', 'Rate-limited access for researchers who sign up with an organisation, never with a reporter.'],
  ['Working with partners', 'How a newsroom or legal defence fund can be featured, and what it does and does not receive.'],
];

export default function Page() {
  return (
    <>
      <PageHeader title="Press and data" lead="Data and embeds for newsrooms and researchers." />
      <div className="max-w-3xl">
        <PendingNotice>None of these are available yet. Press contact details will be published here once confirmed.</PendingNotice>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {items.map(([t, d]) => (<li key={t}><Card className="h-full"><CardTitle>{t}</CardTitle><CardBody>{d}</CardBody></Card></li>))}
        </ul>
        <p className="mt-8 text-muted">Published reports are allegations, not findings. Please say so when you quote them.</p>
      </div>
    </>
  );
}
