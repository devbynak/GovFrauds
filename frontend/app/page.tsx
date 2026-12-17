import Link from 'next/link';
import { brand } from '@/lib/brand';
import { buttonClasses } from '@/components/ui/Button';

/** Placeholder until the Phase C home redesign. Shows only the one promise and the design system link. */
export default function Home() {
  return (
    <section className="max-w-2xl">
      <h1 className="font-serif text-4xl font-semibold text-ink md:text-5xl">{brand.tagline}</h1>
      <p className="mt-4 text-lg text-muted">
        Home page redesign arrives in Phase C. Reports are allegations, not findings.
      </p>
      <p className="mt-6">
        <Link href="/styleguide" className={buttonClasses('secondary')}>View the design system</Link>
      </p>
    </section>
  );
}
