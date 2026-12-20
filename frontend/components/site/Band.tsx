import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Full-width section band with a centred container inside. Break out of the page container using the class in globals.css. */
export function Band({ tone = 'plain', className, children, ...rest }: { tone?: 'plain' | 'soft' | 'accent'; className?: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  const bg = { plain: '', soft: 'bg-surface-2', accent: 'bg-accent-soft' }[tone];
  return (
    <section {...rest} className={cn('full-bleed', bg, className)}>
      <div className="mx-auto max-w-container px-4 py-12 md:px-6 md:py-20">{children}</div>
    </section>
  );
}
