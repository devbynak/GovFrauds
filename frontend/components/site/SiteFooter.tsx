import Link from 'next/link';
import { Logo } from '@/components/ui/Logo';
import { brand } from '@/lib/brand';
import { navGroup, navLabel } from '@/lib/site';

function Group({ title, paths }: { title: string; paths: string[] }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wide text-muted">{title}</h2>
      <ul className="mt-3 flex flex-col">
        {paths.map((p) => (
          <li key={p}>
            <Link href={p} className="inline-flex min-h-tap items-center text-base text-ink no-underline hover:underline">{navLabel[p]}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-surface">
      <div className="mx-auto grid max-w-container gap-8 px-4 py-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-6">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted">
            {brand.tagline} Reports are allegations, not findings. This service never asks for your name, never uses cookies and loads nothing from other websites.
          </p>
        </div>
        <Group title="Use the service" paths={['/report', '/reports', '/map', '/dashboard', '/resolutions']} />
        <Group title="Learn more" paths={['/how-it-works', '/safety', '/faq', '/trust', '/about', '/press']} />
        <Group title="Legal" paths={navGroup('legal').map((r) => r.path)} />
      </div>
    </footer>
  );
}
