# MindQuest Setup & Moving to a New Computer

MindQuest is a local-first Next.js app. All data lives in `dev.db` (SQLite) in
the project root; sessions are signed with a secret stored in `.auth-secret`.

## Prerequisites

- Node.js 22+ (uses built-in `node:sqlite` and TypeScript type stripping)
- npm

## First-time setup on a new computer

```bash
git clone <your-repo-url> project3
cd project3
npm ci
cp .env.example .env          # optional; app runs without it
npm run db:init               # create tables (or npm run db:migrate from data.json)
npm run dev                   # starts on http://localhost:3005
```

If you already have data on the old computer, copy these files over BEFORE
starting the server:

```text
dev.db
dev.db-wal
dev.db-shm
.auth-secret
.env
```

`.auth-secret` keeps existing login sessions valid. `dev.db` contains all user
accounts and assessments. `data.json` is the legacy seed/backup source.

## Secrets

- `.auth-secret` is auto-generated on first run and ignored by git.
- `AUTH_SECRET` env var overrides it when set.
- Keep both private; losing `.auth-secret` only invalidates old sessions, it
  does not lock user data.

## Database backup & restore

```bash
# Create a timestamped copy in backups/
node scripts/backup-db.mjs

# Restore a backup (path must live under backups/):
node scripts/restore-db.mjs backups/2026-08-03T12-00-00/dev.db
```

Restore stops short of the running server: restart MindQuest after restoring.

## Production deployment (Docker)

```bash
cp .env.example .env
docker compose up -d --build
```

The container listens on `http://localhost:3005`. SQLite data is stored in the
`mindquest-data` Docker volume via `DB_PATH=/app/data/dev.db`.

### Monetization environment

- `STRIPE_SECRET_KEY`, `STRIPE_PRICE_ID`, and `STRIPE_WEBHOOK_SECRET` enable
  real Pro subscriptions through Stripe Checkout and the Customer Portal.
- Add the webhook endpoint `https://your-domain.example/api/payment/webhook` in
  Stripe and subscribe to `checkout.session.completed`,
  `customer.subscription.created`, `customer.subscription.updated`, and
  `customer.subscription.deleted`.
- `PRO_ACTIVATION_KEY` remains the fallback for local and demo deployments.

## Useful commands

```bash
npm run lint        # eslint
npm test            # unit tests (node:test)
npm run build       # production build (stops dev server first on this machine)
npm run check       # lint + test + build
npm run db:plan you@example.com pro   # local Pro upgrade
```

## Repository layout (file planning)

```text
src/app/                    # pages + API routes (App Router)
src/components/             # shared UI (header, banners, cards, i18n sections)
src/lib/                    # domain logic: schema, db, scoring, reports, i18n
  schema.ts                 # canonical SQLite schema (source of truth)
  db.ts                     # repo layer + startup migrations
  scoring.ts                # assessment scoring (pure, unit-tested)
  norms.ts                  # percentiles + response quality checks
  retake.ts                 # cognitive retake window rules
  integrated.ts             # six-pillar integrated report
  job-fit.ts                # 12-role talent matching engine
  role-paths.ts             # role growth paths
  courses.ts                # course recommendation library
  overview.ts               # profile overview aggregation helpers
  translations-ja.ts        # global Japanese UI catalog (en -> ja)
src/middleware.ts           # CSRF origin check for /api mutations
tests/                      # unit tests (node:test, import .ts directly)
scripts/                    # db init/reset/migrate, backup/restore, autostart
```

## i18n policy

- Page UI dictionaries are `zh` / `en` pairs passed to `useI18n`.
- Japanese is applied automatically by `translations-ja.ts` (en string -> ja).
- Content libraries (question banks, report prose, role names, methodology)
  currently fall back to English in Japanese mode; add `ja` variants next.

## Development rules

- Read `node_modules/next/dist/docs/` before changing Next.js code; this
  Next.js version has breaking changes.
- Keep `npm run lint`, `npm test`, and `npm run build` green.
- Update `src/lib/schema.ts` when the data model changes; `db.ts` migrates
  existing databases on startup.
