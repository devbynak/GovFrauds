import type { ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/lib/cn';

const tones = {
  info: 'border-info bg-info-soft',
  warning: 'border-warning bg-warning-soft',
  danger: 'border-danger bg-danger-soft',
} as const;

/** Inline callout. Always has a heading word so meaning never depends on colour. */
export function Notice({ tone = 'info', title, children }: { tone?: keyof typeof tones; title: string; children?: ReactNode }) {
  return (
    <div role="note" className={cn('flex gap-3 rounded-lg border-2 p-4', tones[tone])}>
      <Icon name={tone === 'info' ? 'info' : 'alert'} className="mt-1 shrink-0" />
      <div>
        <p className="font-bold text-ink">{title}</p>
        {children ? <div className="mt-1 text-base text-ink">{children}</div> : null}
      </div>
    </div>
  );
}

/** Used on every legal page until counsel has reviewed it. */
export function DraftNotice() {
  return (
    <Notice tone="warning" title="Draft. Not yet in force.">
      This text has not been reviewed by a lawyer. Do not rely on it. It will be replaced before the service opens.
    </Notice>
  );
}

/** Used on pages that describe features that are not built yet. */
export function PendingNotice({ children }: { children: ReactNode }) {
  return <Notice tone="info" title="Pending">{children}</Notice>;
}
