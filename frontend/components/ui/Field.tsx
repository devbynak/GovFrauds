'use client';
import { useId, type ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Icon } from './Icon';

export interface FieldChrome {
  label: string;
  hint?: ReactNode;
  error?: ReactNode;
  /** Marks the field as required for assistive tech and shows the word, not just a star. */
  required?: boolean;
}

/** Wires label, hint and error to a control with stable ids. */
export function useFieldIds(idProp?: string) {
  const auto = useId();
  const id = idProp ?? auto;
  return { id, hintId: `${id}-hint`, errorId: `${id}-error` };
}

export function describedBy(ids: { hintId: string; errorId: string }, c: Pick<FieldChrome, 'hint' | 'error'>, extra?: string) {
  return [c.hint ? ids.hintId : null, c.error ? ids.errorId : null, extra].filter(Boolean).join(' ') || undefined;
}

export function Field({
  ids, chrome, children, className,
}: {
  ids: { id: string; hintId: string; errorId: string };
  chrome: FieldChrome;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={ids.id} className="text-sm font-semibold text-ink">
        {chrome.label}
        {chrome.required ? <span className="ml-1 font-normal text-muted">(required)</span> : null}
      </label>
      {chrome.hint ? <p id={ids.hintId} className="text-sm text-muted">{chrome.hint}</p> : null}
      {children}
      {chrome.error ? (
        <p id={ids.errorId} className="flex items-start gap-2 text-sm font-medium text-danger">
          <Icon name="alert" size={18} className="mt-0.5 shrink-0" />
          <span>{chrome.error}</span>
        </p>
      ) : null}
    </div>
  );
}

export const controlClasses = (invalid: boolean) =>
  cn(
    'w-full min-h-tap rounded-md border bg-surface px-3 py-2 text-base text-ink',
    'placeholder:text-muted transition-colors duration-fast ease-calm',
    'hover:border-ink disabled:cursor-not-allowed disabled:opacity-55',
    invalid ? 'border-danger border-2' : 'border-border-strong',
  );
