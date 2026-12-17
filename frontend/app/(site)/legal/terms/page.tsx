import { PageHeader } from '@/components/site/PageHeader';
import { DraftNotice } from '@/components/site/Notice';
import { Prose } from '@/components/site/Prose';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/legal/terms');

export default function Page() {
  return (
    <>
      <PageHeader title="Terms of use (draft)" />
      <div className="max-w-prose">
        <DraftNotice />
        <Prose>
          <h2>What this service is</h2>
          <p>A way to describe corruption at public offices without giving your name. Reviewers check each report and publish some as allegations. The service is not a court, a police force or an investigator.</p>
          <h2>What you agree to</h2>
          <ul>
            <li>Report only what you believe to be true.</li>
            <li>Do not include other people&apos;s private details, threats, or content that is unlawful.</li>
            <li>Do not use the service to harass someone or to flood it with false reports.</li>
          </ul>
          <h2>What we may do</h2>
          <ul>
            <li>Edit, redact, decline or remove a report. We say so in a public transparency note, without personal details.</li>
            <li>Pause intake if the service is being abused.</li>
          </ul>
          <h2>No guarantee</h2>
          <p>We cannot promise that a report is published, how long it takes, or that anyone acts on it. We cannot reply to you, because we do not know who you are.</p>
          <h2>Governing law and contact</h2>
          <p>To be written with counsel. Complaints go to the grievance officer.</p>
        </Prose>
      </div>
    </>
  );
}
