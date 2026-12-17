# Deploy

Decided: Neon (Postgres), Vercel (frontend), Fly (API). None of these accounts were created from this repository.

1. Neon: create a project, run `backend/db/schema.sql`, keep the connection string in Fly secrets as `DATABASE_URL`.
2. Fly: set the app name in `backend/fly.toml`, `fly secrets set AUTH_SECRET=... DATABASE_URL=...`, `fly deploy`. Start with `INTAKE_PAUSED=true`.
3. Vercel: import `frontend/`, set `NEXT_PUBLIC_SITE_URL`, `DEMO_DATA=false` for production, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_INTAKE_OPEN=false` until launch.
4. Staging and production use separate Neon branches, Fly apps and Vercel environments.
5. Request logs: switch off proxy and platform access logs for `/api/reports`, or accept the conflict with rule 2 knowingly.
6. Backup and restore drill: restore a Neon branch to a point in time, confirm no `raw_text` remains for decided reports, record the date here.

Blocker: the API still uses an in-memory store. A Postgres store matching `store/memory.js` must be added before deploying.
