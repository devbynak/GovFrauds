'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { brand } from '@/lib/brand';
import { cn } from '@/lib/cn';
import { LeaveQuickly } from './LeaveQuickly';

export interface NavItem { href: string; label: string }

export function SiteHeader({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = (href: string) => (href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`));

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface">
      <div className="mx-auto flex max-w-container items-center justify-between gap-3 px-4 py-2 md:px-6">
        <Link href="/" aria-label={`${brand.name} home`} className="rounded-md no-underline">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {items.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              aria-current={current(i.href) ? 'page' : undefined}
              className={cn(
                'inline-flex min-h-tap items-center rounded-md px-3 text-sm font-semibold no-underline hover:bg-surface-2',
                current(i.href) ? 'text-ink underline decoration-accent decoration-4 underline-offset-8' : 'text-muted',
              )}
            >
              {i.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LeaveQuickly />
          <div className="hidden lg:block"><ThemeToggle /></div>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex min-h-tap min-w-tap items-center justify-center rounded-md border border-border-strong lg:hidden"
          >
            <Icon name={open ? 'x' : 'menu'} />
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-border px-4 py-3 lg:hidden">
          <ul className="flex flex-col">
            {items.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  onClick={() => setOpen(false)}
                  aria-current={current(i.href) ? 'page' : undefined}
                  className={cn('flex min-h-tap items-center rounded-md px-2 text-base font-semibold no-underline', current(i.href) ? 'bg-accent-soft text-ink' : 'text-ink')}
                >
                  {i.label}
                </Link>
              </li>
            ))}
            <li className="pt-2"><ThemeToggle /></li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
