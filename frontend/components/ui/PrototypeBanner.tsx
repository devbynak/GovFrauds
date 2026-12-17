import { SHOW_PROTOTYPE_BANNER } from '@/lib/brand';

/** Honest status line (CLAUDE.md rule 7). Removed only by flipping the flag when the user confirms launch. */
export function PrototypeBanner() {
  if (!SHOW_PROTOTYPE_BANNER) return null;
  return (
    <div className="border-b border-warning bg-warning-soft px-4 py-2 text-center text-sm font-medium text-warning">
      Prototype. Not yet open to the public. Do not submit real reports.
    </div>
  );
}
