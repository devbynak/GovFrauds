import { PageHeader } from '@/components/site/PageHeader';
import { PendingNotice } from '@/components/site/Notice';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/about');

const sections = [
  ['Team', 'Names and roles of the people who run the service will be published here before launch.'],
  ['Funding', 'Who pays for the service, and any condition attached, will be published here before launch. We will not accept funding that gives a funder access to reports or to reporters.'],
  ['Governance', 'Who can change the rules, who reviews the moderators, and how a complaint about the service itself is handled will be published here before launch.'],
];

export default function Page() {
  return (
    <>
      <PageHeader title="About, team, funding and governance" lead="Who runs this service, who pays for it, and who holds it to account." />
      <div className="max-w-3xl">
        <PendingNotice>This page is a skeleton. Each section below is a placeholder until the facts are confirmed. Nothing here is invented.</PendingNotice>
        <div className="mt-8 flex flex-col gap-4">
          {sections.map(([t, d]) => (<Card key={t}><CardTitle as="h2">{t}</CardTitle><CardBody>{d}</CardBody></Card>))}
          <Card>
            <CardTitle as="h2">Partners</CardTitle>
            <CardBody>Pending. No partner is shown until it has agreed in writing to be named.</CardBody>
          </Card>
        </div>
        <h2 className="mb-3 mt-10 text-2xl font-semibold">How we will work with partners</h2>
        <p>A partner newsroom or legal defence fund will receive aggregate patterns and published reports. It will never receive raw submissions or anything about a reporter, because we do not hold that. A partner cannot see a report before it is reviewed.</p>
        <ul className="mt-4 list-disc pl-6">
          <li className="mt-2"><strong>Referral:</strong> a partner can ask us to publish or update a specific reviewed report. We never pass on a reporter, because we cannot.</li>
          <li className="mt-2"><strong>From report to story or case:</strong> a partner reads published reports and patterns, does its own checking and decides what to pursue. That work is the partner&apos;s, not ours.</li>
        </ul>
      </div>
    </>
  );
}
