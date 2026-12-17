import { describe, expect, it } from 'vitest';
import { applyFilters, paginate, parseFilters, toQuery } from './browse';
import type { SampleReport } from './sample';

const mk = (i: number, over: Partial<SampleReport> = {}): SampleReport => ({
  ref: `SMP-${String(i).padStart(4, '0')}`, stateSlug: 'kerala', officeSlug: 'police', category: 'Bribe demanded',
  severity: 2, date: `2026-11-${String(i).padStart(2, '0')}`, summary: 's', ...over,
});

describe('parseFilters', () => {
  it('reads valid values and ignores junk', () => {
    const f = parseFilters(new URLSearchParams('state=kerala&severity=9&from=yesterday&to=2026-12-01&view=table&page=-3'));
    expect(f).toMatchObject({ state: 'kerala', severity: '', from: '', to: '2026-12-01', view: 'table', page: 1 });
  });
  it('defaults to cards, page 1', () => expect(parseFilters({})).toMatchObject({ view: 'cards', page: 1 }));
});

describe('toQuery', () => {
  it('omits defaults and round-trips', () => {
    expect(toQuery(parseFilters({}))).toBe('');
    const f = parseFilters(new URLSearchParams('office=police&severity=3&view=table&page=2'));
    expect(parseFilters(new URLSearchParams(toQuery(f)))).toEqual(f);
  });
});

describe('applyFilters', () => {
  const data = [mk(1), mk(2, { stateSlug: 'bihar', severity: 4 }), mk(3, { officeSlug: 'health', date: '2026-12-05' })];
  it('combines filters', () => {
    expect(applyFilters(data, parseFilters({ state: 'bihar' })).map((r) => r.ref)).toEqual(['SMP-0002']);
    expect(applyFilters(data, parseFilters({ severity: '2', from: '2026-12-01' })).map((r) => r.ref)).toEqual(['SMP-0003']);
  });
  it('sorts newest first', () => expect(applyFilters(data, parseFilters({})).map((r) => r.ref)[0]).toBe('SMP-0003'));
});

describe('paginate', () => {
  it('clamps the page and reports totals', () => {
    const p = paginate(Array.from({ length: 13 }, (_, i) => i), 99, 6);
    expect(p).toMatchObject({ page: 3, pages: 3, total: 13 });
    expect(p.items).toEqual([12]);
  });
  it('handles empty', () => expect(paginate([], 1)).toMatchObject({ pages: 1, total: 0, items: [] }));
});
