import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { severityScale, type Severity } from '@/lib/theme';
import { Icon, type IconName } from './Icon';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-surface-2 text-ink border-border-strong',
  accent: 'bg-accent-soft text-accent border-accent',
  success: 'bg-success-soft text-success border-success',
  warning: 'bg-warning-soft text-warning border-warning',
  danger: 'bg-danger-soft text-danger border-danger',
  info: 'bg-info-soft text-info border-info',
};

const toneIcon: Partial<Record<BadgeTone, IconName>> = {
  success: 'check', warning: 'alert', danger: 'alert', info: 'info',
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Tones with meaning (success, warning, danger, info) get an icon by default so colour is never the only cue. */
  icon?: IconName | false;
}

export function Badge({ tone = 'neutral', icon, className, children, ...rest }: BadgeProps) {
  const name = icon === false ? undefined : icon ?? toneIcon[tone];
  return (
    <span
      className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-semibold', tones[tone], className)}
      {...rest}
    >
      {name ? <Icon name={name} size={14} /> : null}
      {children}
    </span>
  );
}

function Shape({ shape }: { shape: 'circle' | 'triangle' | 'square' | 'diamond' }) {
  const p = { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'currentColor', 'aria-hidden': true } as const;
  if (shape === 'circle') return <svg {...p}><circle cx="6" cy="6" r="5" /></svg>;
  if (shape === 'triangle') return <svg {...p}><path d="M6 1l5.500 10h-11z" /></svg>;
  if (shape === 'square') return <svg {...p}><rect x="1.500" y="1.500" width="9" height="9" /></svg>;
  return <svg {...p}><path d="M6 .500L11.500 6 6 11.500.500 6z" /></svg>;
}

const sevClass: Record<Severity, string> = {
  1: 'bg-sev-1 text-on-sev-1',
  2: 'bg-sev-2 text-on-sev-2',
  3: 'bg-sev-3 text-on-sev-3',
  4: 'bg-sev-4 text-on-sev-4',
};

/** Severity: colour ramp plus a distinct shape plus the word. Never colour alone. */
export function SeverityBadge({ level, className }: { level: Severity; className?: string }) {
  const s = severityScale[level];
  return (
    <span className={cn('inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold', sevClass[level], className)}>
      <Shape shape={s.shape} />
      {s.label}
    </span>
  );
}

/** Required on every sample record, number and chart (CLAUDE.md rule 6). */
export function SampleDataLabel({ className, children = 'Sample data' }: { className?: string; children?: ReactNode }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-sm border border-dashed border-warning bg-warning-soft px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-warning', className)}>
      {children}
    </span>
  );
}
