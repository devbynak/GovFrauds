'use client';
import { useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/lib/cn';
import { Field, controlClasses, describedBy, useFieldIds, type FieldChrome } from './Field';

export interface ComboOption { value: string; label: string }

export interface ComboboxProps extends FieldChrome {
  options: ComboOption[];
  value: string | null;
  onChange: (value: string | null) => void;
  placeholder?: string;
  /** Text shown when the filter matches nothing. */
  emptyText?: string;
  id?: string;
}

/** ARIA 1.2 editable combobox with list autocomplete. Used for state and office pickers. */
export function Combobox({
  options, value, onChange, placeholder, emptyText = 'No matches', label, hint, error, required, id: idProp,
}: ComboboxProps) {
  const ids = useFieldIds(idProp);
  const listId = useId();
  const selected = options.find((o) => o.value === value) ?? null;
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const text = query ?? selected?.label ?? '';
  const filtered = useMemo(() => {
    const q = (query ?? '').trim().toLowerCase();
    return q ? options.filter((o) => o.label.toLowerCase().includes(q)) : options;
  }, [options, query]);

  const commit = (o: ComboOption | undefined) => {
    if (o) onChange(o.value);
    setQuery(null);
    setOpen(false);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) { setOpen(true); return; }
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Home' && open) {
      e.preventDefault(); setActive(0);
    } else if (e.key === 'End' && open) {
      e.preventDefault(); setActive(Math.max(filtered.length - 1, 0));
    } else if (e.key === 'Enter' && open) {
      e.preventDefault(); commit(filtered[active]);
    } else if (e.key === 'Escape') {
      if (open) { e.preventDefault(); setOpen(false); setQuery(null); }
    }
  };

  const optionId = (i: number) => `${listId}-o${i}`;

  return (
    <Field ids={ids} chrome={{ label, hint, error, required }}>
      <div className="relative">
        <input
          ref={inputRef}
          id={ids.id}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-activedescendant={open && filtered[active] ? optionId(active) : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(ids, { hint, error })}
          autoComplete="off"
          placeholder={placeholder}
          value={text}
          className={controlClasses(Boolean(error))}
          onChange={(e) => { setQuery(e.target.value); setActive(0); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => { setOpen(false); setQuery(null); }}
          onKeyDown={onKeyDown}
        />
        <ul
          id={listId}
          role="listbox"
          aria-label={label}
          hidden={!open}
          className="absolute z-20 mt-1 max-h-64 w-full overflow-auto rounded-md border border-border-strong bg-surface p-1 shadow-md"
        >
          {filtered.length === 0 ? (
            <li role="presentation" className="px-3 py-2 text-sm text-muted">{emptyText}</li>
          ) : (
            filtered.map((o, i) => (
              <li
                key={o.value}
                id={optionId(i)}
                role="option"
                aria-selected={o.value === value}
                onMouseDown={(e) => { e.preventDefault(); commit(o); }}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'flex min-h-tap cursor-pointer items-center rounded-sm px-3 py-2 text-base',
                  i === active && 'bg-accent-soft',
                  o.value === value && 'font-semibold',
                )}
              >
                {o.label}
              </li>
            ))
          )}
        </ul>
      </div>
      <p className="sr-only" role="status" aria-live="polite">
        {open ? `${filtered.length} ${filtered.length === 1 ? 'option' : 'options'} available` : ''}
      </p>
    </Field>
  );
}
