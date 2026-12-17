# Deploy

Decided: Neon (Postgres), Vercel (frontend), Fly (API). None of these accounts were created from this repository.

1. Neon: create a project, run `backend/db/schema.sql`, keep the connection string in Fly secrets as `DATABASE_URL`.
2. Fly: set the app name in `backend/fly.toml`, `fly secrets set AUTH_SECRET=... DATABASE_URL=...`, `fly deploy`. Start with `INTAKE_PAUSED=true`.
3. Vercel: import `frontend/`, set `NEXT_PUBLIC_SITE_URL`, `DEMO_DATA=false` for production, `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_INTAKE_OPEN=false` until launch.
4. Staging and production use separate Neon branches, Fly apps and Vercel environments.
5. Request logs (decision 2, confirmed): no platform or proxy access logs for `/api/reports` or any public route.
   - Fly: do not attach a log shipper. Check `fly logs` shows no request lines. The app has no request logger and `backend/test/api.test.js` fails if a submission writes to the console.
   - Vercel: keep log drains off and do not enable Web Analytics or Speed Insights.
   - Neon: leave query logging off. Keep `raw_text` out of any log or error output.
   - Verify after each deploy by sending a test report and searching every log for its text and your address.
6. Backups: keep point-in-time retention at the shortest Neon allows (set it to 24 hours or less on the plan chosen) so raw text of decided reports ages out. Backup and restore drill: restore a Neon branch to a point in time, confirm no `raw_text` remains for decided reports, record the date here.

Blocker: the API still uses an in-memory store. A Postgres store matching `store/memory.js` must be added before deploying.
