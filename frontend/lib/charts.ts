import { officeBySlug } from './offices';
import { countBy } from './sample';
import { severityScale, type Severity } from './theme';
import { publishedReports } from './sample';

export interface ChartDataset {
  id: 'office-type' | 'category' | 'severity';
  title: string;
  /** Sentence that states the finding. Empty datasets return null from `datasets()`. */
  summary: string;
  rows: { label: string; value: number }[];
  filename: string;
}

/** The charts the site offers, built from published reports. Empty list when there is nothing to chart. */
export function datasets(): ChartDataset[] {
  const reports = publishedReports();
  if (reports.length === 0) return [];
  const office = countBy('officeSlug', (s) => officeBySlug(s)?.name ?? s);
  const category = countBy('category', (s) => s);
  const sev = ([4, 3, 2, 1] as Severity[]).map((l) => ({ label: severityScale[l].label, value: reports.filter((r) => r.severity === l).length }));
  return [
    { id: 'office-type', title: 'Reports by office type', summary: `${office[0].label} has the most published reports.`, rows: office.map((c) => ({ label: c.label, value: c.count })), filename: 'reports-by-office-type' },
    { id: 'category', title: 'Reports by category', summary: `${category[0].label} is the most common category.`, rows: category.map((c) => ({ label: c.label, value: c.count })), filename: 'reports-by-category' },
    { id: 'severity', title: 'Reports by severity', summary: 'Severity is set by a reviewer and is an estimate of seriousness, not of truth.', rows: sev, filename: 'reports-by-severity' },
  ];
}

export const datasetById = (id: string) => datasets().find((d) => d.id === id);
