'use client';
import { forwardRef, type SelectHTMLAttributes } from 'react';
import { Field, controlClasses, describedBy, useFieldIds, type FieldChrome } from './Field';
import { Icon } from './Icon';
import { cn } from '@/lib/cn';

export interface SelectOption { value: string; label: string; disabled?: boolean }
export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'required'>, FieldChrome {
  options: SelectOption[];
  placeholder?: string;
}

/** Native select on purpose: it is the most reliable control on low-end Android browsers. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, required, id: idProp, className, options, placeholder, ...rest }, ref,
) {
  const ids = useFieldIds(idProp);
  return (
    <Field ids={ids} chrome={{ label, hint, error, required }}>
      <div className="relative">
        <select
          ref={ref}
          id={ids.id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, { hint, error })}
          className={cn(controlClasses(Boolean(error)), 'appearance-none pr-10', className)}
          {...rest}
        >
          {placeholder ? <option value="">{placeholder}</option> : null}
          {options.map((o) => (
            <option key={o.value} value={o.value} disabled={o.disabled}>{o.label}</option>
          ))}
        </select>
        <Icon name="chevronDown" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
      </div>
    </Field>
  );
});
