'use client';
import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { Field, controlClasses, describedBy, useFieldIds, type FieldChrome } from './Field';
import { cn } from '@/lib/cn';

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'required'>, FieldChrome {
  /** Shows "n of max" and keeps it available to assistive tech without chatter. */
  showCount?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, required, id: idProp, className, showCount, maxLength, value, rows = 5, ...rest }, ref,
) {
  const ids = useFieldIds(idProp);
  const countId = `${ids.id}-count`;
  const length = typeof value === 'string' ? value.length : undefined;
  return (
    <Field ids={ids} chrome={{ label, hint, error, required }}>
      <textarea
        ref={ref}
        id={ids.id}
        rows={rows}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, { hint, error }, showCount && maxLength ? countId : undefined)}
        className={cn(controlClasses(Boolean(error)), 'resize-y leading-body', className)}
        {...rest}
      />
      {showCount && maxLength && length !== undefined ? (
        <p id={countId} className="text-right text-xs text-muted">{length} of {maxLength} characters</p>
      ) : null}
    </Field>
  );
});
