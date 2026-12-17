/**
 * Runtime switches. Read on the server at build or request time. Nothing here is secret.
 *
 * DEMO_DATA: anything other than the exact string "false" keeps sample data and the
 * "Sample data" banner on. Set DEMO_DATA=false in production to remove both (CLAUDE.md rule 6).
 */
export const demoData: boolean = process.env.DEMO_DATA !== 'false';

/** Canonical origin used for canonical URLs, the sitemap and social cards. */
export const siteUrl: string = (process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000').replace(/\/+$/, '');

/** Neutral page the "Leave quickly" button opens. */
export const LEAVE_URL = 'https://www.wikipedia.org/';

/**
 * Whether the report form really sends. False (the default) means the form is a preview:
 * everything works on screen but nothing leaves the browser. Turn on only in Stage 1 onward
 * (docs/LAUNCH.md), with NEXT_PUBLIC_INTAKE_OPEN=true and NEXT_PUBLIC_API_URL set.
 */
export const intakeOpen: boolean = process.env.NEXT_PUBLIC_INTAKE_OPEN === 'true';
export const apiUrl: string = (process.env.NEXT_PUBLIC_API_URL ?? '').replace(/\/+$/, '');

/** Days a report may wait before the desk marks it overdue. Internal only; never shown publicly as a promise. */
export const reviewTargetDays: number = Number(process.env.NEXT_PUBLIC_REVIEW_TARGET_DAYS ?? 3);

/** Partners are shown only after the owner confirms each one in writing. Empty means show none. */
export const confirmedPartners: { name: string; href: string }[] = [];
