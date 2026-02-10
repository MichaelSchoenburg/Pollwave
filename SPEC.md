# Pollwave – Specification Sheet

## Overview
A Slido-like live polling app with multi-question polls, admin CRUD, and authentication.
Participants vote via QR code using **pure HTML forms (zero JavaScript)**.
Results display live via **Supabase Realtime + JavaScript**.

## Stack
| Component | Technology |
|---|---|
| Hosting / Compute | Cloudflare Workers |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (email/password) |
| Realtime | Supabase Realtime (postgres_changes) |
| Routing | Hono (lightweight CF Workers framework) |
| QR Code | `qrcode` npm package (server-side) |

## Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        Cloudflare Worker                                │
│                                                                         │
│  /admin/*          Admin SPA (JS allowed)         ← Auth required       │
│    /admin              → Admin dashboard HTML                           │
│    /api/auth/me        → Verify session                                 │
│    /api/polls          → CRUD polls                                     │
│    /api/polls/:id/questions  → CRUD questions                           │
│                                                                         │
│  /vote/:pollId/*   Voting (ZERO JavaScript)                             │
│    GET  /vote/:id           → Redirect to first question                │
│    GET  /vote/:id/q/:qid   → Render question form                      │
│    POST /vote/:id/q/:qid   → Save vote → redirect to next or thanks    │
│                                                                         │
│  /results          Results display (JS + Supabase Realtime)             │
│    GET /results?id=:pollId  → Live results page (embeddable)            │
│                                                                         │
│  /api/data/:id     JSON API for results page                            │
│  /api/config       Public Supabase URL + anon key                       │
└────────────────────────────┬────────────────────────────────────────────┘
                             │
                    ┌────────▼────────┐
                    │    Supabase     │
                    │  ┌───────────┐  │
                    │  │ auth.users│  │  ← Admin accounts
                    │  ├───────────┤  │
                    │  │ polls     │  │  ← Poll metadata
                    │  ├───────────┤  │
                    │  │ questions │  │  ← Questions per poll
                    │  ├───────────┤  │
                    │  │ votes     │  │  ← Individual votes (Realtime enabled)
                    │  └───────────┘  │
                    └─────────────────┘
```

## Database Schema

### Table: `polls`
| Column | Type | Description |
|---|---|---|
| `id` | `uuid` PK | Unique poll identifier |
| `title` | `text` | Poll title / event name |
| `created_by` | `uuid` FK → auth.users | Owner |
| `is_active` | `boolean` | Whether voting is open |
| `created_at` | `timestamptz` | Creation timestamp |

### Table: `questions`
| Column | Type | Description |
|---|---|---|
| `id` | `uuid` PK | Unique question identifier |
| `poll_id` | `uuid` FK → polls.id | Parent poll |
| `question_text` | `text` | The question |
| `options` | `jsonb` | Array of option strings |
| `sort_order` | `integer` | Display order (0-based) |
| `created_at` | `timestamptz` | Creation timestamp |

### Table: `votes`
| Column | Type | Description |
|---|---|---|
| `id` | `uuid` PK | Unique vote identifier |
| `question_id` | `uuid` FK → questions.id | Which question |
| `option_index` | `integer` | Chosen option (0-based) |
| `voter_token` | `text` | Duplicate prevention token |
| `created_at` | `timestamptz` | Timestamp |

**Constraints:** `UNIQUE(question_id, voter_token)`

## Voting Flow (No JavaScript)

```
Scan QR → GET /vote/:pollId
  ↓ (302 redirect)
GET /vote/:pollId/q/:firstQuestionId
  ↓ (render HTML form)
User taps option → POST /vote/:pollId/q/:questionId
  ↓ (save vote, 302 redirect)
GET /vote/:pollId/q/:nextQuestionId
  ↓ ... repeat ...
POST last question → 302 → GET /vote/:pollId/done
  ↓ (render thank-you page)
```

Cookie `pw_token_{pollId}` persists the voter_token across questions.

## Admin Authentication
- Supabase Auth with email/password
- Admin SPA stores JWT in memory (not localStorage)
- Worker validates JWT via `supabase.auth.getUser(token)` on every admin API call
- No public registration – first user created via Supabase dashboard

## Environment Variables (Cloudflare Workers Secrets)
```
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_KEY=eyJhbG...
```

## Embedding Results
```html
<iframe src="https://pollwave.your-worker.dev/results?id=POLL_ID"
  width="800" height="600" frameborder="0"></iframe>
```
