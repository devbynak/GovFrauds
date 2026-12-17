import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import './globals.css';
import { brand } from '@/lib/brand';
import { Logo } from '@/components/ui/Logo';
import { PrototypeBanner } from '@/components/ui/PrototypeBanner';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ToastProvider } from '@/components/ui/Toast';

export const metadata: Metadata = {
  title: { default: brand.name, template: `%s | ${brand.name}` },
  description: `${brand.tagline} Reports are allegations, not findings.`,
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f4' },
    { media: '(prefers-color-scheme: dark)', color: '#101514' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:text-on-accent">
          Skip to main content
        </a>
        <PrototypeBanner />
        <header className="border-b border-border bg-surface">
          <div className="mx-auto flex max-w-container items-center justify-between gap-4 px-4 py-3 md:px-6">
            <Link href="/" aria-label={`${brand.name} home`} className="rounded-md no-underline">
              <Logo />
            </Link>
            <ThemeToggle />
          </div>
        </header>
        <ToastProvider>
          <main id="main" tabIndex={-1} className="mx-auto max-w-container px-4 py-8 md:px-6 md:py-12">
            {children}
          </main>
        </ToastProvider>
      </body>
    </html>
  );
}
