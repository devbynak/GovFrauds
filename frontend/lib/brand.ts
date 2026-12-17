/**
 * One config value controls the name and logo everywhere.
 * To rename the product, change ACTIVE_BRAND below. No other file hardcodes the name.
 *
 * "working" is the current placeholder. The other five are the shortlist in
 * docs/NAMES.md. Availability of domain and trademark is NOT checked yet.
 */

export type MarkId = 'shield' | 'ripple' | 'door' | 'ledger' | 'wave' | 'window';

export interface Brand {
  /** Display name, used in the header, titles and metadata. */
  name: string;
  /** Short form for tight spaces. */
  shortName: string;
  /** Devanagari rendering, shown beside the Latin name when set. */
  nameHindi?: string;
  tagline: string;
  /** Which logo mark to draw. */
  mark: MarkId;
  /** Production domain. Empty until the user confirms one. */
  domain: string;
}

export const BRANDS = {
  working: {
    name: 'GovFrauds',
    shortName: 'GovFrauds',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'shield',
    domain: '',
  },
  saakshi: {
    name: 'Saakshi',
    shortName: 'Saakshi',
    nameHindi: 'साक्षी',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'ripple',
    domain: '',
  },
  janDwar: {
    name: 'Jan Dwar',
    shortName: 'Jan Dwar',
    nameHindi: 'जन द्वार',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'door',
    domain: '',
  },
  khulaKhata: {
    name: 'Khula Khata',
    shortName: 'Khula Khata',
    nameHindi: 'खुला खाता',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'ledger',
    domain: '',
  },
  sunwai: {
    name: 'Sunwai',
    shortName: 'Sunwai',
    nameHindi: 'सुनवाई',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'wave',
    domain: '',
  },
  pardarshi: {
    name: 'Pardarshi',
    shortName: 'Pardarshi',
    nameHindi: 'पारदर्शी',
    tagline: 'Report corruption. Stay anonymous.',
    mark: 'window',
    domain: '',
  },
} as const satisfies Record<string, Brand>;

export type BrandKey = keyof typeof BRANDS;

/** Change this one value to swap name and logo across the whole site. */
export const ACTIVE_BRAND: BrandKey = 'working';

export const brand: Brand = BRANDS[ACTIVE_BRAND];

/** Shown on every page until the user confirms launch (docs/LAUNCH.md). */
export const SHOW_PROTOTYPE_BANNER = true;
