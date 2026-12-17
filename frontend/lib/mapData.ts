import india from '@svg-maps/india';
import { regions } from './geo';

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const MERGED = 'dadra-and-nagar-haveli-and-daman-and-diu';

export interface MapShape { id: string; slug: string; name: string; path: string }

/** SVG shapes keyed to our region slugs. Two old shapes merge into one UT (2020). */
export const mapShapes: MapShape[] = india.locations.map((l: { id: string; name: string; path: string }) => {
  const slug = l.id === 'dn' || l.id === 'dd' ? MERGED : slugify(l.name);
  return { id: l.id, slug, name: regions.find((r) => r.slug === slug)?.name ?? l.name, path: l.path };
});

export const mapViewBox: string = india.viewBox;

/** Regions with no shape on this map. They are in the table, and noted under the map. */
export const regionsWithoutShape = regions.filter((r) => !mapShapes.some((s) => s.slug === r.slug));

/** 0 for none, otherwise 1 to 4, relative to the busiest region. */
export function binFor(count: number, max: number): 0 | 1 | 2 | 3 | 4 {
  if (count <= 0 || max <= 0) return 0;
  return Math.min(4, Math.max(1, Math.ceil((count / max) * 4))) as 1 | 2 | 3 | 4;
}
export const binMix = [0, 18, 40, 65, 90] as const;
