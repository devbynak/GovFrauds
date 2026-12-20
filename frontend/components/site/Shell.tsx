import type { ReactNode } from 'react';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';
import { SampleBanner } from './SampleBanner';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { navGroup, navLabel } from '@/lib/site';

const headerItems = navGroup('main').map((r) => ({ href: r.path, label: navLabel[r.path] }));

/** The public page frame: skip link, status banners, sticky header (with Leave quickly), footer. */
export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-on-accent">
        Skip to main content
      </a>
      <PrototypeBanner />
      <SampleBanner />
      <SiteHeader items={headerItems} />
      <main id="main" tabIndex={-1} className="mx-auto max-w-container overflow-x-clip px-4 py-8 outline-none md:px-6 md:py-12">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
