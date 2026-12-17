import { demoData } from '@/lib/config';

/** Persistent banner while sample data is on. Gone when DEMO_DATA=false (CLAUDE.md rule 6). */
export function SampleBanner() {
  if (!demoData) return null;
  return (
    <div role="note" className="border-b border-warning bg-warning-soft px-4 py-1.5 text-center text-sm font-semibold text-warning">
      <span className="sm:hidden">Sample data, not real reports.</span>
      <span className="hidden sm:inline">Sample data, not real reports. Every record, number and chart marked this way is made up for design review.</span>
    </div>
  );
}
