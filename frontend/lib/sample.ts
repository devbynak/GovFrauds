/**
 * SAMPLE DATA. Fictional. Used only while DEMO_DATA is on, and every place that shows it
 * must show a visible "Sample data" label (CLAUDE.md rule 6). No real office, place or
 * person is described. Dates are day precision (rule 2).
 */
import type { Severity } from './theme';
import { demoData } from './config';

export interface SampleReport {
  ref: string;
  stateSlug: string;
  officeSlug: string;
  category: string;
  severity: Severity;
  /** ISO date, day precision. */
  date: string;
  summary: string;
}

const all: SampleReport[] = [
  { ref: 'SMP-0001', stateSlug: 'kerala', officeSlug: 'revenue', category: 'Bribe demanded', severity: 2, date: '2026-11-04', summary: 'A clerk at a sample revenue office is alleged to have asked for extra payment to release a routine land record copy.' },
  { ref: 'SMP-0002', stateSlug: 'uttar-pradesh', officeSlug: 'police', category: 'Extortion', severity: 4, date: '2026-11-09', summary: 'A sample report alleges repeated demands for money at a roadside check. Held for two-reviewer approval.' },
  { ref: 'SMP-0003', stateSlug: 'karnataka', officeSlug: 'transport', category: 'Favouritism in services', severity: 2, date: '2026-11-15', summary: 'A sample report alleges that licence test slots go first to people who use an agent.' },
  { ref: 'SMP-0004', stateSlug: 'maharashtra', officeSlug: 'municipal', category: 'Funds misused', severity: 3, date: '2026-11-21', summary: 'A sample report alleges that a drain repair paid for by a local body was never carried out.' },
  { ref: 'SMP-0005', stateSlug: 'bihar', officeSlug: 'health', category: 'Bribe demanded', severity: 3, date: '2026-11-27', summary: 'A sample report alleges payment was asked for a service that should be free at a government clinic.' },
  { ref: 'SMP-0006', stateSlug: 'tamil-nadu', officeSlug: 'education', category: 'Fake documents', severity: 1, date: '2026-12-02', summary: 'A sample report alleges a scholarship form was processed with an altered income certificate.' },
  { ref: 'SMP-0007', stateSlug: 'delhi', officeSlug: 'utilities', category: 'Bribe demanded', severity: 1, date: '2026-12-06', summary: 'A sample report alleges an extra fee was asked for a new utility connection.' },
  { ref: 'SMP-0008', stateSlug: 'kerala', officeSlug: 'municipal', category: 'Funds misused', severity: 2, date: '2026-12-11', summary: 'A sample report alleges a building permit fee was collected but not recorded.' },
];

/** Reports that may be shown. Empty when DEMO_DATA=false (no real reports exist yet). */
export const publishedReports = (): SampleReport[] => (demoData ? all : []);

export const reportByRef = (ref: string): SampleReport | undefined => publishedReports().find((r) => r.ref === ref);

export const allSampleRefs = (): string[] => all.map((r) => r.ref);

export interface Count { label: string; slug: string; count: number }

export function countBy(key: 'stateSlug' | 'officeSlug' | 'category', labelOf: (slug: string) => string): Count[] {
  const map = new Map<string, number>();
  for (const r of publishedReports()) map.set(r[key], (map.get(r[key]) ?? 0) + 1);
  return [...map.entries()].map(([slug, count]) => ({ slug, label: labelOf(slug), count })).sort((a, b) => b.count - a.count);
}
