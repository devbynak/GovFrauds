export interface OfficeType { slug: string; name: string; blurb: string }

export const officeTypes: OfficeType[] = [
  { slug: 'police', name: 'Police', blurb: 'Police stations, traffic police and related units.' },
  { slug: 'municipal', name: 'Municipal and local bodies', blurb: 'Municipal corporations, councils and panchayats.' },
  { slug: 'revenue', name: 'Revenue and land records', blurb: 'Tehsil, taluk and registration offices.' },
  { slug: 'transport', name: 'Transport and licensing', blurb: 'Regional transport offices, permits and licences.' },
  { slug: 'health', name: 'Health services', blurb: 'Government hospitals, clinics and health schemes.' },
  { slug: 'education', name: 'Education', blurb: 'Government schools, colleges and scholarship offices.' },
  { slug: 'utilities', name: 'Electricity and utilities', blurb: 'Power, water and sanitation departments.' },
  { slug: 'other', name: 'Other public offices', blurb: 'Any other government office or public body.' },
];

export const officeBySlug = (slug: string): OfficeType | undefined => officeTypes.find((o) => o.slug === slug);
