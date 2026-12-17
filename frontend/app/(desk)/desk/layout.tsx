import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export const metadata: Metadata = { title: 'Staff desk', robots: { index: false, follow: false } };

/** Dense working frame: slim header, no marketing footer, full width. */
export default function DeskLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-border bg-surface px-4 py-2">
        <div className="flex items-center gap-3"><span className="hidden sm:inline"><Logo size={24} /></span><span className="rounded-sm bg-surface-2 px-2 py-0.5 text-xs font-bold uppercase tracking-wide">Staff desk</span></div>
        <div className="flex items-center gap-2"><Link href="/" className="text-sm">Public site</Link><ThemeToggle /></div>
      </header>
      <main id="main" tabIndex={-1} className="px-3 py-4 outline-none md:px-6">{children}</main>
    </>
  );
}
