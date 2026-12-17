import { brand as activeBrand, type Brand, type MarkId } from '@/lib/brand';
import { cn } from '@/lib/cn';

/** Marks are simple geometric glyphs on a 32 grid, drawn with currentColor so they theme for free. */
function Mark({ id, size }: { id: MarkId; size: number }) {
  const common = { width: size, height: size, viewBox: '0 0 32 32', fill: 'none', 'aria-hidden': true, focusable: false } as const;
  switch (id) {
    case 'ripple':
      return (<svg {...common}><circle cx="16" cy="16" r="3.5" fill="currentColor" /><circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="2" opacity=".7" /><circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="2" opacity=".4" /></svg>);
    case 'door':
      return (<svg {...common}><path d="M7 28V9a9 9 0 0118 0v19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /><path d="M13 28V14a3 3 0 016 0v14" fill="currentColor" opacity=".85" /></svg>);
    case 'ledger':
      return (<svg {...common}><rect x="5" y="5" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="2.5" /><path d="M10 12h12M10 17h12M10 22h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>);
    case 'wave':
      return (<svg {...common}><path d="M7 5H5v22h2M25 5h2v22h-2" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /><path d="M11 13v6M16 9v14M21 13v6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>);
    case 'window':
      return (<svg {...common}><rect x="5" y="5" width="22" height="22" rx="4" stroke="currentColor" strokeWidth="2.5" /><path d="M16 5v22M5 16h22" stroke="currentColor" strokeWidth="2.5" /></svg>);
    case 'shield':
    default:
      return (<svg {...common}><path d="M16 3l11 4.500v8c0 6.500-4.500 11.500-11 13.500C9.500 27 5 22 5 15.500v-8L16 3z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /><path d="M11.500 16l3.500 3.500 6-7" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" /></svg>);
  }
}

/** Pass `of` only to preview a candidate brand (styleguide). Everywhere else the active brand is used. */
export function Logo({ className, size = 28, showName = true, of }: { className?: string; size?: number; showName?: boolean; of?: Brand }) {
  const brand = of ?? activeBrand;
  return (
    <span className={cn('inline-flex items-center gap-2 text-ink', className)}>
      <span className="text-accent"><Mark id={brand.mark} size={size} /></span>
      {showName ? (
        <span className="font-serif text-xl font-semibold tracking-tight">
          {brand.name}
          {brand.nameHindi ? (
            <span lang="hi" className="ml-2 font-sans text-sm font-medium text-muted">{brand.nameHindi}</span>
          ) : null}
        </span>
      ) : (
        <span className="sr-only">{brand.name}</span>
      )}
    </span>
  );
}

export { Mark };
