import type { SampleReport } from './sample';

export interface Filters {
  state: string; office: string; category: string; severity: string; from: string; to: string;
  view: 'cards' | 'table'; page: number;
}
export const PAGE_SIZE = 6;

const isoDay = /^\d{4}-\d{2}-\d{2}$/;

/** Read filters from URL parameters, ignoring anything malformed. Works with URLSearchParams or a plain object. */
export function parseFilters(params: URLSearchParams | Record<string, string | undefined>): Filters {
  const get = (k: string) => (params instanceof URLSearchParams ? params.get(k) : params[k]) ?? '';
  const page = Number.parseInt(get('page'), 10);
  const sev = get('severity');
  return {
    state: get('state'), office: get('office'), category: get('category'),
    severity: ['1', '2', '3', '4'].includes(sev) ? sev : '',
    from: isoDay.test(get('from')) ? get('from') : '',
    to: isoDay.test(get('to')) ? get('to') : '',
    view: get('view') === 'table' ? 'table' : 'cards',
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** Only non-default values go in the URL, so links stay short and clean. */
export function toQuery(f: Partial<Filters>): string {
  const q = new URLSearchParams();
  for (const k of ['state', 'office', 'category', 'severity', 'from', 'to'] as const) if (f[k]) q.set(k, f[k] as string);
  if (f.view === 'table') q.set('view', 'table');
  if (f.page && f.page > 1) q.set('page', String(f.page));
  const s = q.toString();
  return s ? `?${s}` : '';
}

export function applyFilters(reports: SampleReport[], f: Filters): SampleReport[] {
  return reports
    .filter((r) => (!f.state || r.stateSlug === f.state)
      && (!f.office || r.officeSlug === f.office)
      && (!f.category || r.category === f.category)
      && (!f.severity || r.severity === Number(f.severity))
      && (!f.from || r.date >= f.from)
      && (!f.to || r.date <= f.to))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.ref.localeCompare(b.ref)));
}

export function paginate<T>(items: T[], page: number, size = PAGE_SIZE) {
  const pages = Math.max(1, Math.ceil(items.length / size));
  const current = Math.min(page, pages);
  return { items: items.slice((current - 1) * size, current * size), page: current, pages, total: items.length };
}

export const activeFilterCount = (f: Filters) => (['state', 'office', 'category', 'severity', 'from', 'to'] as const).filter((k) => f[k]).length;
