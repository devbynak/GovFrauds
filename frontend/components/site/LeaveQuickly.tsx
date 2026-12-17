'use client';
import { LEAVE_URL } from '@/lib/config';
import { Icon } from '@/components/ui/Icon';

/**
 * Replaces this page with a neutral site, so Back does not return here. Nothing is stored in
 * the browser, so there is nothing to clear except what is on screen; form state (Phase C)
 * lives in memory and disappears with the page.
 */
export function LeaveQuickly() {
  return (
    <button
      type="button"
      onClick={() => window.location.replace(LEAVE_URL)}
      className="inline-flex min-h-tap items-center gap-1.5 whitespace-nowrap rounded-md border-2 border-danger bg-danger-soft px-2 text-xs sm:gap-2 sm:px-3 sm:text-sm font-bold text-danger hover:bg-danger hover:text-bg"
    >
      <Icon name="exit" size={18} />
      Leave quickly
    </button>
  );
}
