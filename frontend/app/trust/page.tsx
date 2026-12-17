import { PageHeader } from '@/components/site/PageHeader';
import { Notice } from '@/components/site/Notice';
import { Badge, Table, TBody, Td, Th, THead, Tr } from '@/components/ui';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/trust');

type Status = 'Live' | 'Built, not live' | 'Planned';
const rows: [string, string, Status][] = [
  ['No name, login, cookies or analytics on public pages', 'Public pages load nothing from other websites and set no cookies.', 'Built, not live'],
  ['No network address or device details stored', 'The reporting service keeps no request logs for public routes.', 'Planned'],
  ['No receipt after sending', 'The send step returns no number and no link.', 'Planned'],
  ['Reports shown as allegations', 'Every published report carries the label "Allegation, not verified".', 'Built, not live'],
  ['Sample data always labelled', 'Anything made up for testing carries a visible "Sample data" label and is removed before launch.', 'Built, not live'],
  ['Every staff action logged, tamper-evident', 'An append-only log in which each entry depends on the one before it.', 'Planned'],
  ['Two reviewers for serious reports', 'High severity or related reports need a second reviewer.', 'Planned'],
  ['Honest review times', 'The review time shown is worked out from the real backlog.', 'Planned'],
  ['Public record of disputes and removals', 'A transparency note lists takedowns and disputes without personal details.', 'Planned'],
];

export default function Page() {
  return (
    <>
      <PageHeader title="Why you can trust this service" lead="What it is designed to do, what it never does, and which parts are not live yet." />
      <div className="max-w-4xl">
        <Notice tone="warning" title="Nothing here is live yet">This is a prototype. The table is a checklist we will be held to, and we will update it as each item becomes real.</Notice>
        <div className="mt-8">
          <Table caption="Commitments and their status">
            <THead><Tr><Th>Commitment</Th><Th>What it means</Th><Th>Status</Th></Tr></THead>
            <TBody>
              {rows.map(([a, b, s]) => (
                <Tr key={a}><Th scope="row" className="font-medium">{a}</Th><Td className="text-muted">{b}</Td><Td><Badge tone={s === 'Live' ? 'success' : s === 'Planned' ? 'neutral' : 'info'} icon={false}>{s}</Badge></Td></Tr>
              ))}
            </TBody>
          </Table>
        </div>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">What we cannot do</h2>
        <ul className="list-disc pl-6">
          <li className="mt-2">We cannot investigate, arrest or prosecute anyone.</li>
          <li className="mt-2">We cannot promise a reply or a result, because we cannot contact you.</li>
          <li className="mt-2">We cannot protect you from what your own device or network reveals. See the safety page.</li>
        </ul>
      </div>
    </>
  );
}
