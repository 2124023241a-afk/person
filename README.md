# MindQuest

Psychological assessments (Big Five personality, Multiple Intelligences, Cognitive Ability) with visualized reports and personalized recommendations. Next.js 16 + React 19 + TypeScript + Tailwind CSS 4, SQLite storage via Node's built-in `node:sqlite`.

## Vision & roadmap

MindQuest's long-term goal and current roadmap live in [VISION.md](./VISION.md). Keep developing with that direction in mind: credible methodology, a complete six-assessment journey, a clear Free -> Pro upgrade path, and a stable local-first experience.

## Quick start (Windows)

- **Manual start:** double-click `start-server.bat` - it starts the dev server on port 3005, waits until it is ready, and opens the browser automatically.
- **Auto-start at logon (recommended):** double-click `scripts/install-autostart.cmd` once. MindQuest then starts hidden every time you log in, no action needed.
- **Self-healing:** `scripts/watchdog.mjs` supervises the server and restarts it automatically if it stops responding (installed together with the auto-start task; can also be run manually with `node scripts/watchdog.mjs`).
- **Optional - make plain `localhost` work:** run `scripts/setup-localhost-port80.cmd` once as Administrator. It forwards port 80 to 3005 so typing `localhost` in the browser opens MindQuest.

The app always runs at **http://localhost:3005** (port 3005 is fixed to avoid conflicts with other projects on port 3000). Manual alternatives: `npm run dev` or `npm run build && npm run start`.

> Note: the auto-start task and the port-80 forward only work while this computer is on. "Connection refused" at `localhost` normally means the dev server is not running - use `start-server.bat` or check the MindQuest console window.

**Moving to a new computer:** see [SETUP.md](./SETUP.md) - clone the repo, `npm ci`, and copy `dev.db`, `.auth-secret`, and `.env` from the old machine. Use `node scripts/backup-db.mjs` before leaving and `node scripts/restore-db.mjs backups/<timestamp>/dev.db` after.

## Project overview

MindQuest is a psychological assessment platform: Big Five personality (52 items), Multiple Intelligences (40 items), Values & Motivation (40 items across 10 value types), Emotional & Social Competence (EQ, 30 items), a Capability Profile (33 items covering body, language, and work capabilities, plus an optional body baseline), and a Cognitive Ability test (24 matrix items, forward + backward digit span, and 24 timed symbol items). Users register, take assessments, and get visualized reports with percentiles, previous-result comparison, trend history, and personalized recommendations. Results also feed a talent profile for career direction and employer sharing, plus a personal growth hub with course recommendations and anonymized growth stories.

## Data layer

- Storage is a local SQLite database (`dev.db`) via Node's built-in `node:sqlite` driver - no extra dependencies.
- The canonical schema lives in `src/lib/schema.ts`; `src/lib/db.ts` applies it on startup and exposes a small repo API used by the route handlers.
- `data.json` is the legacy seed/backup store. To (re)build `dev.db` from it:

```bash
npm run db:migrate
```

Other helpers: `npm run db:init` (create tables), `npm run db:reset` (delete and recreate).

## Tests

Core scoring/norm/recommendation logic is covered with Node's built-in test runner:

```bash
npm test
```

## Authority & validity features

- **Methodology on every assessment:** each intro page and report includes a "Methodology & Limitations" panel (framework, item construction, scoring, validity, limitations, references, and disclaimer), so users see exactly what a test measures and does not.
- **Response quality checks:** Big Five submissions are screened for careless responding - failed attention checks, low per-dimension response variance (straight-lining), very narrow response ranges, and contradictions between reverse-scored items. Warnings appear on the report.
- **Honest cognitive reporting:** the cognitive report labels its score a "Cognitive Estimate", shows a typical score range and a within-app sample percentile, and explains that it is a short screening, not a standardized IQ test.
- **Retake guidance:** the cognitive intro page reminds users to wait 30 days between attempts so practice effects do not inflate comparisons.
- **Retake enforcement:** the cognitive test is server-side limited to one attempt every 30 days for Free users; Pro bypasses the cooldown for unlimited retakes.

## Usage logic

- **Recommended next step:** the dashboard suggests which assessment to take next based on progress (Big Five -> Multiple Intelligences -> Values -> EQ & Social -> Capability -> Cognitive), with one-click CTA.
- **Resume support:** all assessments save progress locally and offer "Resume / Start fresh" on return.
- **Sample report preview:** `/report/preview` shows a labeled demo report (radar, dimension breakdown, recommendations, methodology) so visitors can see what they get before registering.
- **History & trends:** every report page links to a history page with score trends over time, and reports compare the latest result against the previous attempt.
- **Integrated advice:** after completing all six assessments, the dashboard unlocks `/report/integrated`, a cross-assessment report that combines personality, intelligence, values, EQ, capability, and cognitive results into an actionable personal plan. Each pillar keeps its own conclusion and links back to the individual report it came from.
- **Talent profile & job fit:** `/report/talent` maps the six assessments to 12 representative roles with match scores, signature strengths, growth areas, career directions, and course recommendations. Users can generate a read-only share link for employers at `/share/[token]`; the public view never exposes email or raw scores.
- **Role growth paths:** each role links to `/report/talent/[roleKey]` with a bilingual 0-6 month route (foundation, practice, proof) plus related courses, so users know what to do next after seeing their match.
- **Growth & learning:** `/growth` turns recommendations into an action list with saved / in-progress / done tracking, and hosts anonymized growth stories so users can see how others improve and share their own path.
- **Profile overview:** `/profile` integrates all six assessment scores, MBTI type, talent matches, growth progress, and data export/delete into one professional personal dashboard.

## Membership & Pro

- Users start on the **Free** plan and can complete all assessments, view individual reports, and access history.
- **Pro** unlocks the full integrated action plan, a 30-day growth plan, deep recommendations on individual reports, resources, unlimited retakes, and early access to new assessments.
- Pricing page: `/pricing`.
- For local operation, set the plan directly:

```bash
npm run db:plan you@example.com pro
```

- Optional self-service activation code: set `PRO_ACTIVATION_KEY` in the environment. The pricing page then accepts that code and upgrades the logged-in user to Pro.
