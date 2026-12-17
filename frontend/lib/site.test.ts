// @vitest-environment node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { navLabel, routes } from './site';

const root = join(__dirname, '..');

function walk(dir: string, out: string[] = []): string[] {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|css)$/.test(n) && !/\.test\./.test(n)) out.push(p);
  }
  return out;
}
const sources = ['app', 'components', 'lib'].flatMap((d) => walk(join(root, d)));
const text = (p: string) => readFileSync(p, 'utf8');

afterEach(() => { vi.unstubAllEnvs(); vi.resetModules(); });

describe('route registry', () => {
  it('has a page file for every registered route', () => {
    for (const r of routes) {
      const rel = r.path === '/' ? '' : r.path;
      const found = ['(site)', '(desk)'].some((g) => existsSync(join(root, 'app', g, rel, 'page.tsx')));
      expect(found, r.path).toBe(true);
    }
  });
  it('has unique paths and titles, and sensible descriptions', () => {
    expect(new Set(routes.map((r) => r.path)).size).toBe(routes.length);
    expect(new Set(routes.map((r) => r.title)).size).toBe(routes.length);
    for (const r of routes) {
      expect(r.description.length, r.path).toBeGreaterThan(30);
      expect(r.description.length, r.path).toBeLessThan(180);
    }
  });
  it('has a short nav label for every linked route', () => {
    for (const r of routes.filter((x) => x.nav !== 'none')) expect(navLabel[r.path], r.path).toBeTruthy();
  });
  it('never indexes the desk', () => {
    expect(routes.find((r) => r.path === '/desk')?.index).toBe(false);
  });
});

describe('sitemap and robots', () => {
  it('omits data pages and the desk while sample data is on', async () => {
    vi.stubEnv('DEMO_DATA', 'true');
    const urls = (await import('../app/sitemap')).default().map((e) => e.url);
    expect(urls.some((u) => u.endsWith('/desk'))).toBe(false);
    for (const p of ['/reports', '/map', '/dashboard', '/resolutions']) expect(urls.some((u) => u.endsWith(p)), p).toBe(false);
    expect(urls.some((u) => u.endsWith('/safety'))).toBe(true);
  });
  it('lists data pages once DEMO_DATA=false, still without the desk', async () => {
    vi.stubEnv('DEMO_DATA', 'false');
    const urls = (await import('../app/sitemap')).default().map((e) => e.url);
    for (const p of ['/reports', '/map', '/dashboard']) expect(urls.some((u) => u.endsWith(p)), p).toBe(true);
    expect(urls.some((u) => u.endsWith('/desk'))).toBe(false);
  });
  it('blocks the desk, styleguide and api in robots and points at the sitemap', async () => {
    const r = (await import('../app/robots')).default();
    const rule = Array.isArray(r.rules) ? r.rules[0] : r.rules;
    expect(rule.disallow).toEqual(expect.arrayContaining(['/desk', '/styleguide', '/api/']));
    expect(r.sitemap).toMatch(/\/sitemap\.xml$/);
  });
});

describe('page metadata', () => {
  it('sets canonical, OpenGraph and Twitter card', async () => {
    const { pageMetadata } = await import('./seo');
    const m = pageMetadata({ path: '/safety', title: 'Safety', description: 'Desc' });
    expect(m.alternates?.canonical).toBe('/safety');
    expect(m.openGraph).toMatchObject({ url: '/safety', type: 'website' });
    expect(m.twitter).toMatchObject({ card: 'summary_large_image' });
    expect(m.robots).toMatchObject({ index: true });
  });
  it('can mark a page noindex', async () => {
    const { pageMetadata } = await import('./seo');
    expect(pageMetadata({ path: '/x', title: 'x', description: 'd', index: false }).robots).toMatchObject({ index: false });
  });
});

describe('sample data switch', () => {
  it('returns no reports when DEMO_DATA=false', async () => {
    vi.stubEnv('DEMO_DATA', 'false');
    const { publishedReports, reportByRef } = await import('./sample');
    expect(publishedReports()).toEqual([]);
    expect(reportByRef('SMP-0001')).toBeUndefined();
  });
  it('shows sample reports by default, all fictional refs', async () => {
    const { publishedReports } = await import('./sample');
    expect(publishedReports().length).toBeGreaterThan(0);
    for (const r of publishedReports()) expect(r.ref).toMatch(/^SMP-\d{4}$/);
  });
});

describe('source rules', () => {
  it('contains no em dash character anywhere in app, components or lib', () => {
    const bad = sources.filter((p) => text(p).includes(String.fromCharCode(0x2014)));
    expect(bad).toEqual([]);
  });
  it('never touches browser storage or cookies (rule 1)', () => {
    const bad = sources.filter((p) => /localStorage|sessionStorage|document\.cookie|indexedDB/.test(text(p)));
    expect(bad).toEqual([]);
  });
  it('makes no third-party request: only allowed absolute URLs appear in source', () => {
    const allowed = ['https://www.wikipedia.org/', 'http://localhost:3000'];
    const found: string[] = [];
    for (const p of sources) {
      for (const m of text(p).matchAll(/https?:\/\/[^\s'"`)<]+/g)) {
        if (!allowed.includes(m[0]) && !/w3\.org/.test(m[0])) found.push(`${p}: ${m[0]}`);
      }
    }
    expect(found).toEqual([]);
  });
  it('promises no fixed review time on public pages (rule 7)', () => {
    const pages = sources.filter((p) => p.includes('/app/') && p.endsWith('page.tsx'));
    const bad = pages.filter((p) => /within\s+\d+\s*(hours?|days?|weeks?)/i.test(text(p)) || /\b\d+\s*(hours?|days?)\s+(review|response)/i.test(text(p)));
    expect(bad).toEqual([]);
  });
  it('never hardcodes the working product name outside brand config', () => {
    const bad = sources.filter((p) => !p.endsWith('lib/brand.ts') && !p.endsWith('lib/brand.test.ts') && !p.includes('/styleguide/') && text(p).includes('GovFrauds'));
    expect(bad).toEqual([]);
  });
});
