import Link from 'next/link';
import { buttonClasses } from '@/components/ui/Button';
import { PageHeader } from '@/components/site/PageHeader';
import { brand } from '@/lib/brand';
import { metaFor } from '@/lib/seo';

export const metadata = metaFor('/', { title: `${brand.name} | ${brand.tagline}`, absoluteTitle: true });

/** Placeholder until the Phase C home redesign. */
export default function Home() {
  return (
    <>
      <PageHeader title={brand.tagline} lead="No name. No login. No tracking. Reports are allegations, not findings." />
      <p className="flex flex-wrap gap-3">
        <Link href="/report" className={buttonClasses('primary', 'lg')}>Report anonymously</Link>
        <Link href="/how-it-works" className={buttonClasses('secondary', 'lg')}>How it works</Link>
      </p>
      <p className="mt-6 text-sm text-muted">The full home page is built in Phase C.</p>
    </>
  );
}
