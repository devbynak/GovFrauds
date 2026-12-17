import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';
import { ToastProvider } from '@/components/ui/Toast';
import { SampleBanner } from '@/components/site/SampleBanner';
import { SiteFooter } from '@/components/site/SiteFooter';
import { SiteHeader } from '@/components/site/SiteHeader';
import { brand } from '@/lib/brand';
import { siteUrl } from '@/lib/config';
import { navGroup, navLabel } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: brand.name, template: `%s | ${brand.name}` },
  description: `${brand.tagline} Reports are allegations, not findings.`,
  applicationName: brand.name,
  referrer: 'no-referrer',
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f4' },
    { media: '(prefers-color-scheme: dark)', color: '#101514' },
  ],
};

const headerItems = navGroup('main').map((r) => ({ href: r.path, label: navLabel[r.path] }));

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-on-accent">
          Skip to main content
        </a>
        <PrototypeBanner />
        <SampleBanner />
        <SiteHeader items={headerItems} />
        <ToastProvider>
          <main id="main" tabIndex={-1} className="mx-auto max-w-container px-4 py-8 outline-none md:px-6 md:py-12">
            {children}
          </main>
        </ToastProvider>
        <SiteFooter />
      </body>
    </html>
  );
}
