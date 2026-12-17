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
