'use client';
import { cloneElement, useId, useState, type ReactElement } from 'react';

/**
 * Tooltip for supplementary text only (never essential info). Shows on hover and focus,
 * stays open while the pointer is over it, and closes on Escape (WCAG 1.4.13).
 */
export function Tooltip({ text, children }: { text: string; children: ReactElement<Record<string, unknown>> }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  return (
    <span
      className="relative inline-flex"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
    >
      {cloneElement(children, {
        'aria-describedby': id,
        onFocus: () => setOpen(true),
        onBlur: () => setOpen(false),
      })}
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className="absolute bottom-full left-1/2 z-30 mb-2 w-max max-w-[16rem] -translate-x-1/2 rounded-md bg-ink px-3 py-2 text-xs font-medium text-bg shadow-md"
      >
        {text}
      </span>
    </span>
  );
}
