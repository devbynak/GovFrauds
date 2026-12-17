import type { HTMLAttributes, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

/**
 * Responsive data table. A caption is required (it names the table for screen readers).
 * The scroll wrapper is focusable so keyboard users can pan wide tables.
 */
export function Table({ caption, children, className, hideCaption }: { caption: string; children: ReactNode; className?: string; hideCaption?: boolean }) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn('w-full overflow-x-auto rounded-lg border border-border bg-surface', className)}
    >
      <table className="w-full border-collapse text-left text-sm">
        <caption className={cn('p-3 text-left text-sm font-semibold text-ink', hideCaption && 'sr-only')}>{caption}</caption>
        {children}
      </table>
    </div>
  );
}

export const THead = (p: HTMLAttributes<HTMLTableSectionElement>) => <thead className="bg-surface-2" {...p} />;
export const TBody = (p: HTMLAttributes<HTMLTableSectionElement>) => <tbody className="divide-y divide-border" {...p} />;
export const Tr = (p: HTMLAttributes<HTMLTableRowElement>) => <tr className="align-top" {...p} />;

export function Th({ className, scope = 'col', ...rest }: ThHTMLAttributes<HTMLTableCellElement>) {
  return <th scope={scope} className={cn('whitespace-nowrap border-b border-border px-3 py-3 font-semibold text-ink', className)} {...rest} />;
}

export function Td({ className, ...rest }: TdHTMLAttributes<HTMLTableCellElement>) {
  return <td className={cn('px-3 py-3 text-ink', className)} {...rest} />;
}
