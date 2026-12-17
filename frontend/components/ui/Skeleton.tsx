import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

/** Decorative placeholder. The parent should set aria-busy="true" and expose a loading message. */
export function Skeleton({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden className={cn('rounded-md bg-surface-2 motion-safe:animate-shimmer', className)} {...rest} />;
}

export function SkeletonText({ lines = 3 }: { lines?: number }) {
  return (
    <div className="flex flex-col gap-2" aria-hidden>
      {Array.from({ length: lines }, (_, i) => (
        <Skeleton key={i} className={cn('h-4', i === lines - 1 ? 'w-2/3' : 'w-full')} />
      ))}
    </div>
  );
}
