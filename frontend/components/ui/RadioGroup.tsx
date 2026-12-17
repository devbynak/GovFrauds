'use client';
import { useId } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export interface RadioOption { value: string; label: string; description?: string }

/** Large tap targets, native radios (keyboard and screen readers work for free). */
export function RadioGroup({
  legend, hint, error, options, value, onChange, name,
}: { legend: string; hint?: string; error?: string | null; options: RadioOption[]; value: string; onChange: (v: string) => void; name?: string }) {
  const auto = useId();
  const group = name ?? auto;
  const errId = `${group}-err`;
  return (
    <fieldset aria-describedby={error ? errId : undefined} aria-invalid={error ? true : undefined}>
      <legend className="sr-only">{legend}</legend>
      {hint ? <p className="mb-3 text-sm text-muted">{hint}</p> : null}
      <div className="flex flex-col gap-2">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              'flex min-h-tap cursor-pointer items-start gap-3 rounded-md border-2 bg-surface p-3 transition-colors duration-fast has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]',
              value === o.value ? 'border-accent bg-accent-soft' : 'border-border-strong hover:border-ink',
            )}
          >
            <input type="radio" name={group} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
            <span aria-hidden className={cn('mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2', value === o.value ? 'border-accent bg-accent text-on-accent' : 'border-border-strong')}>
              {value === o.value ? <Icon name="check" size={14} /> : null}
            </span>
            <span>
              <span className="block font-semibold text-ink">{o.label}</span>
              {o.description ? <span className="block text-sm text-muted">{o.description}</span> : null}
            </span>
          </label>
        ))}
      </div>
      {error ? (
        <p id={errId} className="mt-2 flex items-start gap-2 text-sm font-medium text-danger"><Icon name="alert" size={18} className="mt-0.5 shrink-0" />{error}</p>
      ) : null}
    </fieldset>
  );
}
