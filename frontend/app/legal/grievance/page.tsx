import { PageHeader } from '@/components/site/PageHeader';
import { DraftNotice, PendingNotice } from '@/components/site/Notice';
import { Prose } from '@/components/site/Prose';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/legal/grievance');

export default function Page() {
  return (
    <>
      <PageHeader title="Grievance officer" lead="Where to send a complaint about this service, a dispute about a published report, or a takedown request." />
      <div className="max-w-prose">
        <DraftNotice />
        <div className="mt-6">
          <PendingNotice>The grievance officer has not been named yet. Name, address and contact will be published here before the service opens.</PendingNotice>
        </div>
        <Prose>
          <h2>Who can use this page</h2>
          <ul>
            <li>A person or office named in a published report who says it is wrong or harmful.</li>
            <li>A reporter who believes their report was handled badly. We cannot identify you, so please describe the report by what it says.</li>
            <li>Anyone with a complaint about how the service works.</li>
          </ul>
          <h2>How disputes and takedowns will work</h2>
          <ol>
            <li>You send the complaint to the grievance officer, with the page address of the report and why you object.</li>
            <li>The officer acknowledges it and a reviewer who did not handle the report looks at it.</li>
            <li>The report is kept, corrected, redacted or removed. The outcome is recorded in a public transparency note without personal details.</li>
          </ol>
          <p>The IT Rules, 2021 set deadlines for acknowledging and resolving complaints. Counsel will confirm which apply, and the deadlines we publish will be ones we can meet.</p>
        </Prose>
      </div>
    </>
  );
}
