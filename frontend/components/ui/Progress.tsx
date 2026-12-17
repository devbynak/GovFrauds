import { cn } from '@/lib/cn';

/** Determinate when `value` is given; indeterminate (no aria-valuenow) when omitted. */
export function Progress({ value, max = 100, label, className }: { value?: number; max?: number; label: string; className?: string }) {
  const determinate = typeof value === 'number';
  const pct = determinate ? Math.min(100, Math.max(0, (value / max) * 100)) : 0;
  return (
    <div className={className}>
      <div className="mb-1 flex justify-between text-sm">
        <span className="font-medium text-ink">{label}</span>
        {determinate ? <span className="text-muted">{Math.round(pct)}%</span> : null}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={determinate ? 0 : undefined}
        aria-valuemax={determinate ? max : undefined}
        aria-valuenow={determinate ? value : undefined}
        className="relative h-3 overflow-hidden rounded-full border border-border-strong bg-surface-2"
      >
        {determinate ? (
          <div className="h-full bg-accent transition-[width] duration-slow ease-calm" style={{ width: `${pct}%` }} />
        ) : (
          <div className="absolute inset-y-0 w-2/5 bg-accent motion-safe:animate-indeterminate" />
        )}
      </div>
    </div>
  );
}
