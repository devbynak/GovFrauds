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
- Tokens live in one place (added in Phase A). No inline style strings.

## Phase log

- Phase A (design system and brand): in progress. Scaffold done. Brand direction, database, hosting, languages and pilot scope not yet confirmed.
- Open decision 1: submission time at day precision versus the 72-hour review timers (rule 2 versus Phase D).
- Open decision 2: hosting request logs and backup retention versus rules 2 and "raw text deleted on decision".

## Commands

- Frontend: `cd frontend && npm install && npm run build && npm run lint && npm test`
- Backend: `cd backend && npm install && npm test`
