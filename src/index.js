import { Hono } from 'hono';
import { cors } from 'hono/cors';
import adminRoutes from './routes/admin.js';
import votingRoutes from './routes/voting.js';
import apiRoutes from './routes/api.js';
import { adminPage } from './html/admin.js';
import { resultsPage } from './html/results.js';

const app = new Hono();

// CORS for API endpoints
app.use('/api/*', cors());

// ─── Static pages ───

// Admin SPA
app.get('/admin', (c) => c.html(adminPage()));
app.get('/admin/', (c) => c.html(adminPage()));

// Results page (embeddable)
app.get('/results', (c) => c.html(resultsPage()));
app.get('/results/', (c) => c.html(resultsPage()));

// Root → redirect to admin
app.get('/', (c) => c.redirect('/admin'));

// ─── Route groups ───

// Admin API (under /admin/api/*)
app.route('/admin', adminRoutes);

// Voting (under /vote/*)
app.route('/', votingRoutes);

// Public API (under /api/*)
app.route('/', apiRoutes);

// ─── 404 ───
app.notFound((c) => {
  return c.html(`<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>404</title>
<style>body{font-family:sans-serif;background:#0f0f1a;color:#e8e8f0;display:flex;
align-items:center;justify-content:center;min-height:100vh;margin:0}
.c{text-align:center}h1{font-size:72px;opacity:.2}p{color:#888}</style></head>
<body><div class="c"><h1>404</h1><p>Seite nicht gefunden.</p></div></body></html>`, 404);
});

export default app;
