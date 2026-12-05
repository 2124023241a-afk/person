# MindQuest

Psychological assessments (Big Five personality, Multiple Intelligences, Cognitive Ability) with visualized reports and personalized recommendations. Next.js 16 + React 19 + TypeScript + Tailwind CSS 4, SQLite storage via Node's built-in `node:sqlite`.

## Vision & roadmap

MindQuest's long-term goal and current roadmap live in [VISION.md](./VISION.md). Keep developing with that direction in mind: credible methodology, a complete six-assessment journey, a clear Free -> Pro upgrade path, and a stable local-first experience.

For PostgreSQL migration, cloud deployment, and backup/recovery guidance, see [docs/SCALING.md](./docs/SCALING.md).

For directory conventions and how to add new modules cleanly, see [docs/CODE-STRUCTURE.md](./docs/CODE-STRUCTURE.md).

产品定位、功能范围、用户旅程、指标与路线图见 [docs/PRD.md](./docs/PRD.md)。
面向欧美用户、由一人独立开发执行的 30 天上线计划见 [docs/LAUNCH-30DAY.md](./docs/LAUNCH-30DAY.md)。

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
A complementary Growth & Resilience Profile (growth mindset, learning agility, resilience, perseverance) adds a 30-item self-report module with attention checks and concrete weekly actions for personal-growth planning.
A complementary Energy & Lifestyle Profile adds 15 numeric inputs and benchmark-based scores for sleep, activity, recovery, and load, compared against WHO and public-health reference standards.

## Data layer

- Storage is a local SQLite database (`dev.db`) via Node's built-in `node:sqlite` driver - no extra dependencies.
- The canonical schema lives in `src/lib/schema.ts`; `src/lib/db.ts` applies it on startup and exposes a small repo API used by the route handlers. Assessment repos are built from `src/lib/assessment-repo.ts`, user/share/growth domain repos live under `src/lib/db/`, and the duplicated history/latest/submit route logic is centralized in `src/lib/assessment-route.ts` with pure shaping helpers in `src/lib/route-shaping.ts`.
- PostgreSQL is not wired up yet: pointing `DATABASE_URL` at an external provider makes the app fail fast instead of silently using SQLite. SQLite file URLs are ignored. The migration path and current status live in [docs/SCALING.md](./docs/SCALING.md).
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

The API-level smoke test and the browser smoke test both expect the app to be running on port 3005:

```bash
npm run test:e2e
npm run test:ui
```

`test:ui` verifies that logged-in users keep their session and header state when navigating to the pricing page.

## Security & reliability

- Schema changes are tracked as versioned migrations in `SchemaMigration` and applied idempotently on startup. Future schema edits should be added as new entries in `src/lib/migrations.ts` instead of appending ad-hoc `ensureColumn` calls.
- Rate limiting is stored in SQLite, so limits survive server restarts instead of living in an in-memory map.
- Session tokens are HMAC-signed with algorithm, issuer, and audience checks, and new passwords require at least 8 characters.
- Share links are capped at 90 days. Legacy links without an explicit expiry are treated as expired 90 days after creation.

## Authority & validity features

- **Methodology & Validation page:** `/methodology` publishes every assessment's construct source, adaptation, item construction, scoring, validity, limitations, references, and disclaimer as a public authority asset, in Chinese, English, and Japanese.
- **Methodology on every assessment:** each intro page and report includes a "Methodology & Limitations" panel (framework, item construction, scoring, validity, limitations, references, and disclaimer), so users see exactly what a test measures and does not.
- **Response quality checks:** every self-report assessment now runs the same straight-lining, narrow-range, and attention-aware screening; Big Five also checks failed attention items and contradictions between reverse-scored items. Objective and choice-based modules flag uniform option selection. Warnings appear on the report.
- **Honest cognitive reporting:** the cognitive report labels its score a "Cognitive Estimate", shows a typical score range and a within-app sample percentile, and explains that it is a short screening, not a standardized IQ test.
- **Retake guidance:** the cognitive intro page reminds users to wait 30 days between attempts so practice effects do not inflate comparisons.
- **Retake enforcement:** the cognitive test is server-side limited to one attempt every 30 days for Free users; Pro bypasses the cooldown for unlimited retakes.

## Usage logic

- **Recommended next step:** the dashboard suggests which assessment to take next based on progress (Big Five -> Multiple Intelligences -> Values -> EQ & Social -> Capability -> Cognitive), with one-click CTA.
- **Resume support:** all assessments save progress locally and offer "Resume / Start fresh" on return.
- **Sample report preview:** `/report/preview` shows a labeled demo report (radar, dimension breakdown, recommendations, methodology) so visitors can see what they get before registering.
- **History & trends:** every report page links to a history page with score trends over time, and reports compare the latest result against the previous attempt.
- **Integrated advice:** after completing all six assessments, the dashboard unlocks `/report/integrated`, a cross-assessment report that combines personality, intelligence, values, EQ, capability, and cognitive results into an actionable personal plan. When the Growth & Resilience Profile is available, it adds a dedicated section so the plan also accounts for mindset, learning agility, recovery, and persistence.
- **Talent profile & job fit:** `/report/talent` maps the six assessments to 12 representative roles with match scores, signature strengths, growth areas, career directions, and course recommendations. Users can generate a read-only share link for employers at `/share/[token]`; the public view never exposes email or raw scores.
- **Role growth paths:** each role links to `/report/talent/[roleKey]` with a bilingual 0-6 month route (foundation, practice, proof) plus related courses, so users know what to do next after seeing their match.
- **Score share card:** `/profile` generates a downloadable PNG card (成绩单分享图片卡片) summarizing the six assessment scores, overall score, and MBTI type for sharing with friends.
- **Referral invites:** every user gets a personal invite link; signups are attributed to the inviter and the dashboard shows an invite count, turning product use into organic growth.
- **Growth & Resilience Profile:** a complementary 30-item module measures growth mindset, learning agility, resilience, and perseverance with attention checks. Results appear on the dashboard, in the personal profile and integrated report, and feed the Growth Coach with a resilience tip and concrete weekly actions.
- **Energy & Lifestyle Profile:** a 15-question numeric assessment produces an Energy Index plus four benchmarked scores (sleep, activity, recovery, load), with real-world reference labels and priority improvement actions.
- **Financial Health Profile:** a 12-input quantitative assessment benchmarks emergency buffer, cashflow, protection, and long-term progress against common financial-health reference ranges, producing a Financial Health Index, history trends, and priority improvements.
- **First-run onboarding:** new users see a 3-step guide explaining the six-assessment journey, the ability map, and how insights become actions; it disappears once they start.
- **Assessment Center:** `/assessments` groups every test into core assessments, objective lab, and self profiles with progress and scores in one place.
- **Multi-Domain Risk Attitude:** a 20-item DOSPERT-style module measures financial, health, recreational, social, and ethical risk separately, producing a domain profile and overall risk score.
- **Cognitive Lab:** an interactive objective module runs Stroop (executive control), SART (sustained attention), and abstract sequence reasoning tasks with response-time capture.
- **Critical Thinking Assessment:** a Watson-Glaser-style objective module with 12 items across assumptions, deductions, inferences, and argument evaluation, reported as a per-subtest profile with improvement advice.
- **Workplace Behavior Style (DISC):** a 24-pair forced-choice module covering Dominance, Influence, Steadiness, and Conscientiousness, with a dominant style, secondary style, balance score, and collaboration advice.
- **Fun mini-tests:** Chronotype Profile (morning / intermediate / evening), Brain Dominance Style (left / right / balanced), and Sensory Learning Style (visual / auditory / kinesthetic / mixed) are light, shareable self-knowledge modules with honest "playful, not diagnostic" framing.
- **Trust & compliance:** `/privacy`, `/terms`, and `/data` explain local-first storage, export, deletion, GDPR/CCPA rights, and how data is used; links are present on landing, login, register, pricing, and app headers. Operational details and subprocessors live in `docs/compliance/privacy-ops.md`.
- **Operations:** server and request errors are appended to `logs/app.log`; the watchdog logs restarts and automatically creates a weekly database backup.
- **Localization:** integrated and mainline report long-form prose, recommendations, quality warnings, methodology panels, and assessment intros render in Japanese; all page dictionaries are audited by `scripts/check-translations.mjs` and covered by `npm test`; course titles now display in Japanese; the global font stack includes PingFang SC, Microsoft YaHei, Noto Sans CJK, and Japanese system fonts with optimized rendering.
- **Trackable process:** lifestyle history shows trend curves for energy and all four dimensions, retakes automatically compare against the previous result, and key reports (integrated, resilience, lifestyle) open with an executive summary.
- **Report to action loop:** concrete advice on resilience, lifestyle, and integrated reports can be added to growth goals with one click.
- **Growth Coach Q&A:** `/growth` lets users ask the coach about gaps, this week's plan, energy, resilience, or career direction; answers are built from the user's own data.
- **Optional AI-enhanced coach:** when `COACH_LLM_API_KEY` is set, coach answers are generated from the user's own profile by an OpenAI-compatible model, with the local rule-based answer kept as the automatic fallback.
- **Coach conversations:** the coach keeps a local conversation history, remembers recent questions and answers, includes your 90-day plan, latest weekly review, financial health, and the full assessment suite (including Cognitive Lab, risk, critical thinking, DISC, and fun tests) in its context, answers in Chinese, English, or Japanese, and can be cleared from the chat UI.
- **Monthly Growth Report:** `/growth/report` turns the last 30 days into assessments, lessons, goals, reviews, active days, streak, and milestones with a weekly activity chart.
- **Growth reminders:** the dashboard can ask the browser to remind users at 20:00 for Daily Reset, weekly review, or course continuation.
- **Platform norms & consent:** users can opt in to contribute anonymized scores; the methodology page shows the contributor count and explains how percentiles become platform-owned.
- **Product polish:** light-first research-editorial design system with a complete dark theme, report-first public hero, single-action dashboard hierarchy, journey-style assessment center, actionable profile empty states, editorial report preview, persistent cookie consent, mobile-safe navigation, PWA install prompt, and localized install/skip labels.
- **Assessment validation:** `/admin/validation` tracks sample size, reliability, review status, and reviewer notes per assessment; `/methodology` publishes that status publicly.
- **Retest reliability:** repeated assessments at least 7 days apart are paired automatically; reliability and pair counts appear in the validation admin and methodology pages.
- **Growth analytics:** `/admin/analytics` shows the signup-to-subscription funnel, 1/7/30-day active retention, and recent product events captured by the analytics tracker.
- **Decision analytics:** the analytics admin adds assessment starts/abandonment, 7-day activation, weekly signup cohorts, and course completion rankings.
- **Proactive coach:** the dashboard surfaces prioritized localized insights from assessments, goals, courses, reviews, and streak data via `/api/growth/coach/insight`.
- **Featured stories & monthly trends:** moderators can feature growth stories, and the monthly report compares the current 30 days against the previous period.
- **Character Strengths:** a VIA-inspired 24-strength self-report profile with signature strengths, growth areas, and weekly practice actions, fully integrated into Assessment Center, methodology, validation, and export.
- **Cross-feature integration:** character strengths now appear in the personal profile, Growth Coach answers, proactive Coach Insights, and a central assessment registry that powers status, export, and monthly reporting.
- **Objective ability evidence:** enterprise share reports now separate objective/expert-scored evidence from self-report, show a credibility index, and include N-Back working memory, Processing Speed & Consistency, and Task Switching tasks with accuracy, response time, consistency, and switch-cost scoring.
- **Portfolio evidence:** `/portfolio` manages verifiable projects, certificates, publications, artefacts, and work samples with public links, ability tags, target roles, duration, outcome keywords, and authority notes; items appear in the enterprise share profile with clear source labeling.
- **Goal-driven journey:** users choose a career goal and the dashboard organizes fit, evidence coverage, and next steps around it; `/goal` offers the full role catalog.
- **Cognitive Profile:** `/report/cognition` combines six objective modules into six cognitive dimensions with radar visualization, trends, percentiles, confidence ranges, and next actions.
- **Evidence chain:** enterprise share pages link objective tasks, portfolio, completed courses, lessons, reviews, and streak into a traceable evidence chain.
- **Recruiter team workbench:** `/enterprise/team` lets employers paste several candidate share links to build a local-first team report with average fit, role distribution, cumulative evidence, candidate list, CSV export, and print support.
- **Candidate screening:** the team workbench can focus on a target role, rank candidates by fit, credibility, evidence, recency, or name, keep a persistent shortlist, surface the common gaps for the focus role, and export the screened view to CSV.
- **Actionable reports:** core reports now include a reusable action panel with level interpretation, work meaning, and one-click add-to-goal actions.
- **Playful growth layer:** the dashboard surfaces ability titles and earned badges, a daily brain fact, and a one-minute retake challenge to keep growth feeling rewarding.
- **Jungian Cognitive Functions:** a 40-item trilingual assessment measures eight Jungian functions and reports dominant, auxiliary, and blind-spot functions with radar visualization and next actions.
- **Growth Timeline:** `/timeline` turns assessments, goals, courses, reviews, and portfolio items into one accumulated personal history, raising the cost of switching away.
- **Norm contribution loop:** the dashboard and timeline show contributor status and platform sample size, making the data flywheel visible to users.
- **Unified Pro depth:** cognitive and Jungian reports show free conclusions while keeping deep interpretation, trends, and next actions behind the Pro plan.
- **Growth export and trial nudge:** the timeline exports a personal growth report, and active trial users see a dashboard summary of what they achieved before the trial ends.
- **Career gap analysis:** the talent profile shows what the best-fit role still needs, links gap dimensions to courses, and compares the top two role matches side by side.
- **Decision Calibration & Time Preference:** an objective module measures accuracy, confidence calibration, overconfidence, and delay-discounting patience for realistic estimates and long-term planning.
- **Workplace SJT:** a situational judgment module scores how users choose to act across communication, conflict, execution, collaboration, customer handling, and delegation.
- **Stress & Wellbeing Profile:** an adapted 30-item module measures perceived stress, life satisfaction, meaning in life, and emotional balance against published reference ranges, producing a Wellbeing Index.
- **Interpersonal & Collaboration Profile:** an adapted 22-item module measures four empathy dimensions and five conflict-handling styles, surfacing a dominant style and style balance for team contexts.
- **Growth & learning:** `/growth` turns recommendations into an action list with saved / in-progress / done tracking and completion history, tracks a daily growth streak, hosts a local Growth Coach that turns goals, courses, strengths, gaps, and activity into a next small step, generates a personalized 7-Day Growth Sprint, and guides users through a weekly review. Users can create, complete, and delete personal goals, and anonymized growth stories show how others improve and share their own path.
- **Today's tasks & certificates:** the dashboard merges the next assessment, next course lesson, weekly review, and streak into one daily card; completed courses are collected at `/growth/certificates`.
- **Daily Reset:** the dashboard offers five one-tap positive-psychology micro-actions (gratitude, journal, kindness, movement, focused practice) that update the growth streak, inspired by the Well app's structured daily tasks.
- **PWA offline shell:** a service worker caches the core shell and static assets in production, so the app stays usable on weak or missing connections.
- **Account security:** local password reset links are generated for registered accounts, and `/api/me` now rejects tokens for deleted users.
- **Data processing:** export JSON with all assessment profiles and coach conversations, merge-import goals/courses/reviews/stories/coach conversations back into the account, and delete with a typed confirmation.
- **Platform norms:** percentile reports switch from the theoretical model to in-app sample norms once 20 completed samples exist, and objective reports show a typical reference range.
- **In-app courses:** every recommended course has a real `/growth/courses/[courseId]` learning page with 5 doable lessons, readable lesson content, practice tasks, self-check questions, per-lesson notes, completion tracking, a printable completion certificate, a full `/growth/courses` library with category filters, a "Learn Today" continuation card on `/growth`, and a Pro-gated full-course experience (free users preview the first lesson).
- **Structured course curriculum:** every course now ships a 4-unit professional curriculum (Foundation, Skill Building, Applied Mastery, Consolidation) with learning objectives, worked examples, expert tips, practice tasks, self-check quizzes, and light learning points, while keeping legacy lesson progress stable.
- **Focused lesson mode:** each lesson opens as a dedicated step-by-step study screen (objectives, content, example, practice, self-check) with notes, XP feedback, and a next-lesson flow.
- **90-Day Personal Development Plan:** `/plan` turns assessments, courses, goals, and reviews into a three-phase 30/60/90-day roadmap with trackable actions and a Pro gate for the full plan.
- **Story moderation:** stories auto-hide after 3 reports; emails listed in `MODERATOR_EMAILS` can open `/admin/stories` to review reported and hidden stories, restore false positives, clear reports, or hide inappropriate content, with per-view counts, pagination, and an audit trail of every moderator action.
- **Profile overview:** `/profile` integrates all six assessment scores, MBTI type, talent matches, growth progress, and data export/delete into one professional personal dashboard.

## Membership & Pro

- Users start on the **Free** plan and can complete all assessments, view individual reports, and access history.
- **Pro** unlocks the full integrated action plan, a 30-day growth plan, deep recommendations on individual reports, resources, unlimited retakes, and early access to new assessments.
- Free users can start a **7-day full Pro trial** from `/pricing` (or `npm run db:trial <email>` locally); trials expire automatically.
- Pricing page: `/pricing`.
- For local operation, set the plan directly:

```bash
npm run db:plan you@example.com pro
```

- Optional self-service activation code: set `PRO_ACTIVATION_KEY` in the environment. The pricing page then accepts that code and upgrades the logged-in user to Pro.
- Optional Creem billing (personal stage): set `CREEM_API_KEY`,
  `CREEM_WEBHOOK_SECRET`, `CREEM_CHECKOUT_PRO`, and optionally
  `CREEM_REPORT_CHECKOUT_URL`; register the webhook at `/api/webhooks/creem`.
  Creem takes priority over Stripe and pays out to mainland personal or business
  accounts.
- Optional Stripe billing (company stage): set `STRIPE_SECRET_KEY`,
  `STRIPE_PRICE_ID`, and `STRIPE_WEBHOOK_SECRET` to accept real Pro
  subscriptions through Checkout. Webhooks keep the local plan in sync, and
  subscribed users can manage or cancel from the pricing page via the Stripe
  Customer Portal.

## Production deployment

- `Dockerfile` and `docker-compose.yml` ship a production build that runs on port 3005.
- Set `DB_PATH=/app/data/dev.db` in Docker so SQLite data persists in the `mindquest-data` volume.
- Copy `.env.example` to `.env` and fill in `AUTH_SECRET`, Creem or Stripe keys,
  and moderator emails before starting.

```bash
cp .env.example .env
docker compose up -d --build
```
