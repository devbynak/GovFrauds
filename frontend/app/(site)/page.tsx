import Link from 'next/link';
import { IndiaMap } from '@/components/site/IndiaMap';
import { LanguageSwitcher } from '@/components/site/LanguageSwitcher';
import { ReportCard } from '@/components/site/ReportCard';
import { buttonClasses } from '@/components/ui/Button';
import { Card, CardBody, CardTitle } from '@/components/ui/Card';
import { Icon, SampleDataLabel, type IconName } from '@/components/ui';
import { brand } from '@/lib/brand';
import { confirmedPartners, demoData } from '@/lib/config';
import { countBy, publishedReports } from '@/lib/sample';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/', { title: `${brand.name} | ${brand.tagline}`, absoluteTitle: true });

const safety: { icon: IconName; title: string; text: string }[] = [
  { icon: 'lock', title: 'No login', text: 'No account, no name, no phone number.' },
  { icon: 'eyeOff', title: 'No tracking', text: 'No cookies or analytics. Nothing loads from other websites.' },
  { icon: 'shield', title: 'Never collected', text: 'Your network address and device details are not stored.' },
];

const steps = [
  ['1', 'You report privately', 'Four short steps. No receipt, on purpose, so nothing links the report to you.'],
  ['2', 'People review it', 'A reviewer removes anything that could identify anyone. Serious reports need two reviewers.'],
  ['3', 'It is published as an allegation', 'Never as a finding. Patterns are shared with newsrooms and researchers.'],
];

export default function Home() {
  const counts = Object.fromEntries(countBy('stateSlug', (s) => s).map((c) => [c.slug, c.count]));
  const latest = [...publishedReports()].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      <section aria-labelledby="hero" className="max-w-3xl">
        <h1 id="hero" className="font-serif text-4xl font-semibold leading-tight text-ink md:text-5xl lg:text-5xl">{brand.tagline}</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">Tell us about corruption at a public office. You never give your name, and what you send is reviewed by people before anything is published.</p>
        <p className="mt-6 flex flex-wrap gap-3">
          <Link href="/report" className={buttonClasses('primary', 'lg')}>Report anonymously</Link>
          <Link href="/how-it-works" className={buttonClasses('secondary', 'lg')}>How it works</Link>
        </p>
        <div className="mt-8"><LanguageSwitcher /></div>
      </section>

      <section aria-labelledby="safe-strip">
        <h2 id="safe-strip" className="sr-only">Your safety at a glance</h2>
        <ul className="grid gap-4 md:grid-cols-3">
          {safety.map((s) => (
            <li key={s.title} className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent"><Icon name={s.icon} /></span>
              <div><p className="font-semibold text-ink">{s.title}</p><p className="text-sm text-muted">{s.text}</p></div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm"><Link href="/safety">Read how to stay safe</Link></p>
      </section>

      {publishedReports().length > 0 ? (
        <section aria-labelledby="map-h" className="grid items-center gap-8 md:grid-cols-2">
          <div>
            <h2 id="map-h" className="font-serif text-3xl font-semibold">Where reports come from</h2>
            <p className="mt-3 text-muted">Published reports by state and union territory. Darker means more published reports, not more corruption.</p>
            {demoData ? <p className="mt-3"><SampleDataLabel /></p> : null}
            <p className="mt-4"><Link href="/map" className={buttonClasses('secondary')}>Open the map and table</Link></p>
          </div>
          <IndiaMap counts={counts} sample={demoData} compact />
        </section>
      ) : null}

      <section aria-labelledby="steps-h">
        <h2 id="steps-h" className="font-serif text-3xl font-semibold">How it works</h2>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {steps.map(([n, t, d]) => (
            <li key={n}><Card className="h-full"><p aria-hidden className="font-serif text-4xl text-accent">{n}</p><CardTitle>{t}</CardTitle><CardBody>{d}</CardBody></Card></li>
          ))}
        </ol>
      </section>

      {latest.length > 0 ? (
        <section aria-labelledby="latest-h">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="latest-h" className="font-serif text-3xl font-semibold">Latest published reports</h2>
            <Link href="/reports">See all reports</Link>
          </div>
          <p className="mt-2 text-sm text-muted">Allegations, not findings.</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {latest.map((r) => (<li key={r.ref}><ReportCard report={r} sample={demoData} /></li>))}
          </ul>
        </section>
      ) : null}

      <section aria-labelledby="wins-h">
        <h2 id="wins-h" className="font-serif text-3xl font-semibold">Resolution wins</h2>
        <p className="mt-3 max-w-prose text-muted">When an office changes or an authority acts, and there is a public source to check, it is recorded here. None yet. We would rather show nothing than something we cannot back up.</p>
        <p className="mt-3"><Link href="/resolutions">About resolutions</Link></p>
      </section>

      <section aria-labelledby="safe-h" className="max-w-3xl rounded-lg border border-border bg-surface p-6 md:p-8">
        <h2 id="safe-h" className="font-serif text-3xl font-semibold">Is this safe?</h2>
        <p className="mt-3 text-muted">The site is built so it does not know who you are. It cannot control your phone, your network or the people around you.</p>
        <ul className="mt-4 list-disc pl-6">
          <li className="mt-2">Use a device and network that are not yours or your office&apos;s.</li>
          <li className="mt-2">Do not tell colleagues and do not take screenshots.</li>
          <li className="mt-2">Use Leave quickly, at the top of every page, if someone walks in.</li>
        </ul>
        <p className="mt-4 flex flex-wrap gap-4"><Link href="/safety">Safety advice</Link><Link href="/trust">What is and is not live</Link></p>
      </section>

      {confirmedPartners.length > 0 ? (
        <section aria-labelledby="partners-h">
          <h2 id="partners-h" className="text-sm font-bold uppercase tracking-wide text-muted">Working with</h2>
          <ul className="mt-3 flex flex-wrap gap-6">{confirmedPartners.map((p) => (<li key={p.name}><a href={p.href} rel="noopener noreferrer">{p.name}</a></li>))}</ul>
        </section>
      ) : null}
    </div>
  );
}
