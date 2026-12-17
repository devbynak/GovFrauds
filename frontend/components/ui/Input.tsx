'use client';
import { forwardRef, type InputHTMLAttributes } from 'react';
import { Field, controlClasses, describedBy, useFieldIds, type FieldChrome } from './Field';
import { cn } from '@/lib/cn';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'required'>, FieldChrome {}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, required, id: idProp, className, ...rest }, ref,
) {
  const ids = useFieldIds(idProp);
  return (
    <Field ids={ids} chrome={{ label, hint, error, required }}>
      <input
        ref={ref}
        id={ids.id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(ids, { hint, error })}
        className={cn(controlClasses(Boolean(error)), className)}
        {...rest}
      />
    </Field>
  );
});
