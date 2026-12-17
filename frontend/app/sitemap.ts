import type { MetadataRoute } from 'next';
import { absoluteUrl, isIndexable } from '@/lib/seo';
import { routes } from '@/lib/site';

/** Only indexable static routes. Sample pages and the desk never appear here. */
export default function sitemap(): MetadataRoute.Sitemap {
  return routes.filter(isIndexable).map((r) => ({ url: absoluteUrl(r.path) }));
}
