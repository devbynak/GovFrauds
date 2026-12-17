/**
 * Single registry of static public routes. Navigation, footer, sitemap and tests all read
 * this list, so a page cannot exist in one place and be missing from another.
 */
export type NavGroup = 'main' | 'about' | 'legal' | 'none';

export interface RouteDef {
  path: string;
  title: string;
  description: string;
  /** Where the link appears. */
  nav: NavGroup;
  /** False for pages that must never be indexed. */
  index: boolean;
  /** True when the page shows report data. Such pages are not indexed while DEMO_DATA is on. */
  data?: boolean;
}

export const routes: RouteDef[] = [
  { path: '/', title: 'Report corruption. Stay anonymous.', description: 'Report corruption in public offices without giving your name or creating an account. Reports are allegations, not findings.', nav: 'none', index: true },
  { path: '/report', title: 'Report anonymously', description: 'Tell us what happened at a public office. No name, no login, no tracking.', nav: 'main', index: true },
  { path: '/reports', title: 'Published reports', description: 'Reviewed reports, shown as allegations and not as findings. Filter by state, office, category and severity.', nav: 'main', index: true, data: true },
  { path: '/map', title: 'Map of reports', description: 'Where published reports come from, by state and union territory, with a table alternative.', nav: 'main', index: true, data: true },
  { path: '/dashboard', title: 'Dashboard', description: 'Patterns across published reports: office types, categories and trends.', nav: 'main', index: true, data: true },
  { path: '/resolutions', title: 'Resolutions', description: 'Cases where an office changed or an authority acted, with before and after and source links.', nav: 'main', index: true, data: true },
  { path: '/how-it-works', title: 'How it works', description: 'From a private report to a reviewed, published allegation: each step, and what is never collected.', nav: 'main', index: true },
  { path: '/safety', title: 'Stay safe when you report', description: 'Plain advice on devices, networks, photos and documents so a report cannot be traced to you.', nav: 'main', index: true },
  { path: '/faq', title: 'Questions and answers', description: 'Short answers on anonymity, receipts, evidence, review and what happens next.', nav: 'about', index: true },
  { path: '/trust', title: 'Why you can trust this service', description: 'What the service is designed to do, what it never does, and which parts are not live yet.', nav: 'about', index: true },
  { path: '/about', title: 'About, team, funding and governance', description: 'Who runs the service, how it is funded, how it is governed and who it works with.', nav: 'about', index: true },
  { path: '/press', title: 'Press and data', description: 'Data downloads and embeds for newsrooms and researchers, and how to contact us.', nav: 'about', index: true },
  { path: '/legal/terms', title: 'Terms of use (draft)', description: 'Draft terms of use. Pending legal review.', nav: 'legal', index: true },
  { path: '/legal/privacy', title: 'Privacy notice (draft)', description: 'What is and is not collected. Draft, pending legal review.', nav: 'legal', index: true },
  { path: '/legal/grievance', title: 'Grievance officer', description: 'How to raise a complaint, a dispute or a takedown request.', nav: 'legal', index: true },
  { path: '/desk', title: 'Staff desk', description: 'Moderation workspace for invited staff.', nav: 'none', index: false },
];

export const routeFor = (path: string): RouteDef => {
  const r = routes.find((x) => x.path === path);
  if (!r) throw new Error(`Route not registered in lib/site.ts: ${path}`);
  return r;
}

export const navGroup = (g: NavGroup): RouteDef[] => routes.filter((r) => r.nav === g);

/** Short labels for the header, since page titles are long. */
export const navLabel: Record<string, string> = {
  '/report': 'Report',
  '/reports': 'Reports',
  '/map': 'Map',
  '/dashboard': 'Dashboard',
  '/resolutions': 'Resolutions',
  '/how-it-works': 'How it works',
  '/safety': 'Safety',
  '/faq': 'FAQ',
  '/trust': 'Trust',
  '/about': 'About',
  '/press': 'Press and data',
  '/legal/terms': 'Terms',
  '/legal/privacy': 'Privacy',
  '/legal/grievance': 'Grievance officer',
};
