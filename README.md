# Pollwave

A lightweight, Slido-like live polling app built on Cloudflare Workers + Supabase.

- **Voting:** Pure HTML forms – zero JavaScript on the participant's device
- **Results:** Real-time via Supabase Realtime – embeddable via `<iframe>`
- **Admin:** Full CRUD for polls and questions with authentication

## Quick Start

### 1. Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run `setup.sql` in the SQL Editor
3. Create an admin user: **Authentication → Users → Add User**
4. Copy your credentials from **Settings → API**:
   - Project URL
   - `anon` public key
   - `service_role` secret key

### 2. Cloudflare Workers

```bash
npm install
wrangler secret put SUPABASE_URL
wrangler secret put SUPABASE_ANON_KEY
wrangler secret put SUPABASE_SERVICE_KEY
npm run deploy
```

### 3. Use It

| URL | Purpose |
|---|---|
| `/admin` | Admin dashboard (login required) |
| `/vote/{pollId}` | Participant voting (share via QR) |
| `/results?id={pollId}` | Live results (embed via iframe) |

## Project Structure

```
src/
  index.js              Main Hono router
  supabase.js           Supabase client factory
  auth.js               JWT auth middleware
  routes/
    admin.js            Admin API (CRUD polls + questions)
    voting.js           Voting routes (zero JS HTML)
    api.js              Public data API + config
  html/
    admin.js            Admin SPA template
    vote.js             Voting page templates
    results.js          Live results page template
setup.sql               Database schema
wrangler.toml           CF Workers config
```

## Embedding

```html
<iframe
  src="https://pollwave.your-worker.dev/results?id=POLL_ID"
  width="800" height="600" frameborder="0">
</iframe>
```
