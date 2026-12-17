import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

/** Readable long-form text. Used for safety, legal and policy pages. */
export function Prose({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        'max-w-prose text-base text-ink',
        '[&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:scroll-mt-4',
        '[&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold',
        '[&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mt-2',
        '[&_strong]:font-semibold',
        className,
      )}
    >
      {children}
    </div>
  );
}
