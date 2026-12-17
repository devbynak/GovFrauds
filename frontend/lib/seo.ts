import type { Metadata } from 'next';
import { brand } from './brand';
import { demoData, siteUrl } from './config';
import { routeFor, type RouteDef } from './site';

/** Whether a registered route should be indexed and listed in the sitemap right now. */
export function isIndexable(r: RouteDef): boolean {
  return r.index && !(r.data && demoData);
}

interface Opts { path: string; title: string; description: string; index?: boolean; absoluteTitle?: boolean }

/** Canonical URL, OpenGraph and Twitter card for any page. Keep one source for all pages. */
export function pageMetadata({ path, title, description, index = true, absoluteTitle = false }: Opts): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${brand.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    robots: index ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: { type: 'website', url: path, siteName: brand.name, title: fullTitle, description, locale: 'en_IN' },
    twitter: { card: 'summary_large_image', title: fullTitle, description },
  };
}

/** Metadata for a page that is registered in lib/site.ts. */
export function metaFor(path: string, extra?: Partial<Opts>): Metadata {
  const r = routeFor(path);
  return pageMetadata({ path, title: r.title, description: r.description, index: isIndexable(r), ...extra });
}

export const absoluteUrl = (path: string): string => `${siteUrl}${path}`;
