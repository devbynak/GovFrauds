import express from 'express';
import helmet from 'helmet';
import { loadConfig } from './config.js';
import { createMemoryStore } from './store/memory.js';
import { reportRoutes, deskRoutes } from './routes.js';

// Build the Express app without starting a listener, so tests can drive it.
// Public routes must never store IPs, user agents or request logs (CLAUDE.md rule 2).
// There is deliberately no request logger here.
export function createApp({ config = loadConfig(), store = createMemoryStore(), mailer } = {}) {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', false);
  app.use(helmet({
    referrerPolicy: { policy: 'no-referrer' },
    frameguard: { action: 'deny' },
    contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } },
    hsts: { maxAge: 63072000, includeSubDomains: true, preload: true },
  }));
  app.use((req, res, next) => {
    const o = req.headers.origin;
    if (o && config.corsOrigins.includes(o)) {
      res.set({ 'Access-Control-Allow-Origin': o, Vary: 'Origin', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET, POST' });
    }
    if (req.method === 'OPTIONS') return res.status(204).end();
    next();
  });
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.set('Cache-Control', 'no-store').json({ ok: true });
  });

  app.use(reportRoutes({ store, config }));
  app.use(deskRoutes({ store, config, mailer }));

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });
  // Errors never echo input or stack traces.
  app.use((_err, _req, res, _next) => { res.status(400).json({ error: 'bad_request' }); });

  return app;
}
