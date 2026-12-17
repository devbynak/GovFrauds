import { PageHeader } from '@/components/site/PageHeader';
import { DraftNotice } from '@/components/site/Notice';
import { Prose } from '@/components/site/Prose';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/legal/privacy');

/** Must be re-checked line by line against real behaviour before launch (docs/LAUNCH.md). */
export default function Page() {
  return (
    <>
      <PageHeader title="Privacy notice (draft)" lead="What this service is designed to collect, and what it never collects." />
      <div className="max-w-prose">
        <DraftNotice />
        <Prose>
          <p>The service is a prototype. The behaviour below is the design. Each line will be tested and checked before the service opens, and this notice will say so only when it is true.</p>
          <h2>What we collect when you send a report</h2>
          <ul>
            <li>The text you write, the state and office type you choose, the answers you give, and any files you upload.</li>
            <li>The day the report was sent, as a date only, never a time.</li>
          </ul>
          <h2>What we never collect</h2>
          <ul>
            <li>Your name, phone number, email address or any login.</li>
            <li>Your network address or details about your device or browser, stored or logged.</li>
            <li>Cookies, analytics, advertising identifiers or anything loaded from another website.</li>
          </ul>
          <h2>Files</h2>
          <p>Hidden data in photos and documents is removed before storage. Files are kept in private storage and are seen only by reviewers.</p>
          <h2>Network protection</h2>
          <p>To limit abuse we count requests in memory using a one-way code that changes every hour. The code is never written to disk, and the address cannot be recovered from it.</p>
          <h2>Deletion</h2>
          <p>The raw text of a report is deleted once a reviewer decides on it. A redacted version may remain if it is published.</p>
          <h2>Open questions for counsel</h2>
          <ul>
            <li>Hosting and backups can keep request records outside our control.</li>
            <li>Legal orders to hand over data: we can only hand over what we hold.</li>
          </ul>
        </Prose>
      </div>
    </>
  );
}
