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
- The product name and logo come from `frontend/lib/brand.ts` (`ACTIVE_BRAND`). Do not hardcode the name in components or copy.

## Phase log

- Decisions (confirmed): database Neon, frontend Vercel, API Fly. Languages complete at launch: English, Hindi, Malayalam (Tamil, Bengali, Telugu, Marathi scaffolded). Pilot scope for Stage 2: one office type, nationwide (office type still to be chosen). Brand direction: "something new", so the quiet harbor look below was chosen; revisit if it is not right.
- Phase A (design system and brand): built. Tokens, light and dark, self-hosted Indic fonts, 22 UI components, `/styleguide`, brand config with five shortlisted names in `docs/NAMES.md`. Waiting for the user's "continue".
- Note: the brief described an existing app with `frontend/components` and `frontend/lib`. The repository only held a bare scaffold, so everything is built from scratch and there was no dossier illustration to remove.
- Open decision 1: submission time at day precision versus the 72-hour review timers (rule 2 versus Phase D).
- Open decision 2: hosting request logs and backup retention versus rules 2 and "raw text deleted on decision".

## Commands

- Frontend: `cd frontend && npm install && npm run build && npm run lint && npm test`
- Backend: `cd backend && npm install && npm test`
