import Link from 'next/link';
import { PageHeader } from '@/components/site/PageHeader';
import { Notice, PendingNotice } from '@/components/site/Notice';
import { Prose } from '@/components/site/Prose';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/safety');

/**
 * Reviewed by a person with safety expertise before launch (docs/LAUNCH.md). Advice only:
 * it makes no claim about what the service can do beyond what is built.
 */
export default function Page() {
  return (
    <>
      <PageHeader title="Stay safe when you report" lead="This site is built not to know who you are. Your device, your network and the people around you can still give you away. Here is how to reduce that." />
      <div className="max-w-prose">
        <Notice tone="danger" title="If you are in danger now">
          Call 112, India&apos;s emergency number. This service is not an emergency service and nobody reads reports in real time.
        </Notice>
        <Prose>
          <h2>Before you report</h2>
          <ul>
            <li><strong>Use a device and a network that are not yours or your office&apos;s.</strong> A friend&apos;s phone is better than your work laptop. A public library or cafe is better than home if someone may check your phone.</li>
            <li><strong>Avoid work Wi-Fi and work devices.</strong> Employers can often see which sites are visited.</li>
            <li><strong>Do not tell colleagues,</strong> even people you trust. Fewer people knowing means fewer ways it can come out.</li>
            <li><strong>Do not take screenshots</strong> of the form or of this site. Screenshots are saved to your gallery and often backed up online.</li>
          </ul>
          <h2>While you write</h2>
          <ul>
            <li>Leave out names, phone numbers, ID numbers and vehicle numbers. The form will warn you if text looks like one.</li>
            <li>Describe what happened, where and roughly when. You do not need to say how you know.</li>
            <li>Details only you could know (a small, unusual fact) can point to you. Ask yourself who else knows it.</li>
          </ul>
          <h2>Photos and documents</h2>
          <ul>
            <li>Photos can carry hidden data: the place and time they were taken, the phone model, sometimes a serial number.</li>
            <li>Documents can carry the author&apos;s name, the company name and edit history.</li>
            <li>The service is designed to strip this data from files you upload. Do not rely on that alone. Prefer a photo of a printed page taken on a different device, and crop out names.</li>
          </ul>
          <h2>After you report</h2>
          <ul>
            <li>Clear your browser history for this visit, or use a private window from the start.</li>
            <li>Use the <strong>Leave quickly</strong> button at the top of every page if someone walks in. It opens a neutral site and the Back button will not return here.</li>
            <li>Do not post about the report or discuss it online.</li>
          </ul>
          <h2>If you think you are being watched</h2>
          <ul>
            <li>Stop. Do not use your own phone or computer to look for help.</li>
            <li>Use a different device and network to contact a lawyer or a human rights organisation you trust, or a newsroom you trust.</li>
            <li>Tell one person you fully trust, in person, rather than by message.</li>
            <li>Keep copies of anything you hold safe in a place others cannot reach, not on a shared or work account.</li>
          </ul>
          <h2>Other official routes</h2>
          <p>Official bodies such as the Central Vigilance Commission, state Lokayuktas and anti-corruption bureaus take complaints, but they may ask for your name. Ask them about whistleblower protection before you give it.</p>
        </Prose>
        <div className="mt-8"><PendingNotice>A printable one-page safety card, a Tor onion address and a guide to reporting from a public device are planned. They are not available yet.</PendingNotice></div>
        <p className="mt-6">See also <Link href="/faq">questions and answers</Link>.</p>
      </div>
    </>
  );
}
