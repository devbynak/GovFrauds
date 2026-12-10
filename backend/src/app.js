import express from 'express';
import helmet from 'helmet';

// Build the Express app without starting a listener, so tests can drive it.
// Public routes must never store IPs, user agents or request logs (CLAUDE.md rule 2).
export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet({ referrerPolicy: { policy: 'no-referrer' }, frameguard: { action: 'deny' } }));
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.set('Cache-Control', 'no-store').json({ ok: true });
  });

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });

  return app;
}
