# CLAUDE.md

Working notes for this repository. Keep this file current as phases land.

## Layout

- `frontend/`: Next.js 14 (App Router, TypeScript). Public site and desk.
- `backend/`: Express (ESM, JavaScript). API for submissions, moderation, export.
- `docs/`: runbooks, threat model, moderation capacity, partner onboarding, launch checklist (added in later phases).

## Non-negotiable rules

1. Reporters stay anonymous. No name, email, phone, login, cookies, analytics or third-party requests on public pages.
2. Never store IPs, user agents or request logs for public routes. Submission time is stored at day precision only (see open decision in the phase log).
3. `POST /api/reports` returns no id and no receipt.
4. Reports are allegations, not findings. Say so in the UI.
5. Every desk action goes to an append-only, hash-chained audit log.
6. Sample data is never presented as real. Every sample record, number and chart carries a visible "Sample data" label until real reports exist.
7. If a requirement conflicts with these rules, stop and report it.

## Style

- Never use the em dash character in code, copy, commits or replies. Use a period, colon or comma.
- Mobile-first. Targets 360px to 1920px.
- Tokens live in one place: `frontend/app/tokens.css` (CSS variables) mirrored by `frontend/lib/theme.ts`. Tailwind reads the variables. No inline style strings; React style objects only for values computed at runtime (chart widths, swatches).
- Components live in `frontend/components/ui`, are exported from its `index.ts`, and are documented on the noindex `/styleguide` route.
- Never persist anything in the browser on public pages (no localStorage, sessionStorage, cookies). The theme toggle is per page view on purpose.
- Fonts are self-hosted through `@fontsource` packages imported in `app/fonts.css`. Never add a Google Fonts or other third-party request.
- Severity is never colour alone: always the colour, a shape and the word (`SeverityBadge`). Charts always carry a pattern, direct value labels and a data table (`BarChart`).
- Anything that is sample data uses `SampleDataLabel` or `ChartFrame sample`.
- Static public routes are registered once in `frontend/lib/site.ts`. Nav, footer, sitemap and tests read it. Add a page there first, then add its `page.tsx` and use `metaFor('/path')` for metadata (canonical, OpenGraph, Twitter).
- Pages that show report data set `data: true` in the registry. They are noindex and left out of the sitemap while `DEMO_DATA` is on. Dynamic pages (`/reports/[ref]`, `/offices/[slug]`, `/states/[slug]`) set `index: !demoData`.
- Sample data lives only in `frontend/lib/sample.ts` and is read through `publishedReports()`. With `DEMO_DATA=false` it returns nothing and the banner is gone.
- Do not invent facts. Anything unconfirmed (team, funding, governance, partners, grievance officer, press contact) is shown as "Pending". Legal pages carry `DraftNotice`.
- Do not state a review time or any promise the system cannot keep (rule 7). `lib/site.test.ts` scans for this, for em dashes, browser storage and third-party URLs.
- The product name and logo come from `frontend/lib/brand.ts` (`ACTIVE_BRAND`). Do not hardcode the name in components or copy.

## Phase log

- Decisions (confirmed): database Neon, frontend Vercel, API Fly. Languages complete at launch: English, Hindi, Malayalam (Tamil, Bengali, Telugu, Marathi scaffolded). Pilot scope for Stage 2: one office type, nationwide (office type still to be chosen). Brand direction: "something new", so the quiet harbor look below was chosen; revisit if it is not right.
- Phase A (design system and brand): built. Tokens, light and dark, self-hosted Indic fonts, 22 UI components, `/styleguide`, brand config with five shortlisted names in `docs/NAMES.md`. Done and pushed.
- Phase B (information architecture): built. 20 routes with a shared header, footer, Leave quickly button, sample-data banner, sitemap, robots, canonical and social metadata, OpenGraph image, 404 and error pages, X-Robots-Tag on `/desk` and `/styleguide`. Page bodies for `/`, `/report`, `/reports`, `/map`, `/dashboard` are placeholders until Phase C. Content pages (how it works, safety, FAQ, trust, about, press, legal) are drafted. Done and pushed.
- Phase C (page redesigns): built. Route groups `(site)`, `(desk)`, `embed`. Report flow (in-memory only, preview mode unless `NEXT_PUBLIC_INTAKE_OPEN=true`), browse with URL filters, India map with table, charts with CSV/PNG/embed, resolutions, desk workspace (sample data, two-reviewer state machine, hash-chained audit, keyboard shortcuts). `DEMO_DATA` is server only: client components take a `sample` prop. User said "build all phases", so D to H follow without waiting.
- Phase D (backend): partly built. Express app with zod validation, in-memory store (`backend/src/store/memory.js`), submit returning 204 with no body, hourly salted in-memory rate limits, pause switch, staged rollout (`ENABLED_STATES`, `ENABLED_OFFICE_TYPES`), duplicate clustering that flags only, invite-only desk auth (magic link plus TOTP, server roles), two-reviewer approval, raw text deleted on decision, hash-chained audit, backlog state, helmet and locked CORS. NOT built: Postgres store (schema in `backend/db/schema.sql`), image upload, EXIF stripping, antivirus, object storage and signed URLs, partner and journalist exports and API keys, encrypted columns. Those need provider accounts or decisions.
- Phases E to H: docs and config only (threat model, deploy, launch, incident and takedown, partners, safety card, CI workflow, fly.toml). NOT built: next-intl translations, Playwright E2E, visual regression, axe runs, Lighthouse, Postgres store, real deployment, onion mirror. See `docs/LAUNCH.md` for the open list.
- Redesign (layout only, same look): home and inner pages use full-width bands (`components/site/Band.tsx`, `.full-bleed` in globals.css) and a split `PageHeader`. Tokens, fonts and components unchanged.
- Note: the brief described an existing app with `frontend/components` and `frontend/lib`. The repository only held a bare scaffold, so everything is built from scratch and there was no dossier illustration to remove.
- Decision 1 (confirmed): submission time stays at day precision. Review age is counted in whole days. No 72-hour timers.
- Decision 2 (confirmed): platform access logs off for public routes, shortest backup retention. Steps in `docs/DEPLOY.md`. Still to verify on real hosts after deploy.

## Commands

- Frontend: `cd frontend && npm install && npm run build && npm run lint && npm test`
- Backend: `cd backend && npm install && npm test`
