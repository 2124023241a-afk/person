# MindQuest Vision

## 一句话定位 / One-line positioning

MindQuest is a credible, self-serve psychological assessment platform. Users complete a six-assessment journey (personality, intelligence, values, EQ & social, capability, cognition), see honest visualized reports, and turn the combined insight into an actionable personal plan.

## 未来目标 / Future goal

1. **Authority.** Every assessment shows its framework, item construction, scoring, validity, limitations, references, and disclaimer. Response quality is checked, and cognitive results are reported honestly as estimates, not IQ labels.
2. **Complete journey.** Guide users through all six assessments in a sensible order, with resume support, history, trends, previous-result comparison, and one integrated report that combines every pillar.
3. **Monetization.** Free users can experience the full assessment suite and individual reports. Pro is the clear next step: full integrated action plan, 30-day growth plan, deep report recommendations, unlimited retakes, and early access to new assessments.
4. **Stability & local-first.** The app must always open at `http://localhost:3005` without setup: auto-start at logon, watchdog self-healing, and local SQLite storage that never requires external services.
5. **Trust & privacy.** Users can export their data and delete their account and all assessment history from the app.
6. **Enterprise usefulness.** Turn assessment results into a structured talent profile and role-fit report that employers can open through a share link, so companies can find suitable people without seeing private email or raw scores.
7. **Growth & learning.** Users see their strengths and gaps, receive advice and course recommendations, track learning progress, and learn from anonymized growth stories shared by other users.

## 当前状态 / Current state

- Six assessments: Big Five (52 items with attention checks), Multiple Intelligences (40), Values (40), EQ & Social (30), Capability Profile (33 + optional body baseline), Cognitive (objective matrix, digit span, symbol coding, verbal and numerical items).
- Auth: register / login / logout with hashed passwords and cookie sessions; Free / Pro plans with local activation code and `npm run db:plan <email> pro`.
- Reports: individual latest + history pages, sample report preview, and a Pro-gated integrated report with growth plan and resources.
- Talent profile: a bilingual 12-role job-fit engine (`src/lib/job-fit.ts`) with match scores, strengths, gaps, career directions, and course recommendations (`src/lib/courses.ts`), plus read-only enterprise share links at `/share/[token]`.
- Growth & learning: `/growth` tracks recommended-course progress and hosts anonymized growth stories so users can see how others grow.
- Growth mechanics: `/growth` records a daily streak, personal goals with optional target dates, and course completion history; a local Growth Coach suggests the next small step from assessment results, goals, courses, and activity.
- AI-enhanced coach: when `COACH_LLM_API_KEY` is set, Growth Coach answers are generated from the user's own profile by an OpenAI-compatible model, with the local rule-based answer kept as the automatic fallback.
- Coach conversations: `/growth` keeps a local coach conversation history, feeds the 90-day plan, latest weekly review, financial health, and the full assessment suite (including Cognitive Lab, risk, critical thinking, DISC, and fun tests) into coach context, answers in Chinese, English, or Japanese, and offers a clear-chat action.
- Monetization is Stripe-ready: Checkout subscriptions, webhook-driven plan sync, Customer Portal management, and trial countdowns are implemented; the activation-code flow remains the local fallback.
- In-app courses: recommended courses now open as real learning modules with 5 lessons each, readable content, practice tasks, self-check questions, per-lesson notes, a printable completion certificate, a full course library, a "Learn Today" continuation card, and a Pro-gated full-course experience.
- Course curriculum and plan: every course now has a 4-unit professional curriculum with objectives, examples, expert tips, quizzes, and learning points; a 90-day Personal Development Plan ties assessments, courses, goals, and reviews into a trackable Pro-gated roadmap.
- Focused lesson mode: each lesson has its own step-by-step study screen with notes, self-check, XP feedback, and a next-lesson flow.
- Retention and trust: a unified Today card, a five-action Daily Reset panel that updates the growth streak, course certificate wall, PWA offline shell, platform-norm switching, local password reset, merge-restore, typed delete confirmation, and an API-level E2E smoke test are in place.
- Retention & habits: the dashboard offers browser growth reminders (Daily Reset, weekly review, course continuation), and `/growth/report` turns the last 30 days into assessments, lessons, goals, reviews, active days, streak, and milestones.
- Authority moat: users can opt in to contribute anonymized scores for platform norms; `/methodology` publishes the contributor count and explains how percentiles become platform-owned data.
- Product polish: the primary surfaces use a light-first research-editorial system with a complete dark theme. The public hero leads with a real report preview, the dashboard prioritizes one next action, the assessment center reads as a journey, and empty profile states explain the first assessment path. The app also includes persistent cookie consent, mobile-safe navigation, a PWA install prompt, a skip-to-content link, and localized install/skip labels.
- Story moderation: reports still auto-hide at 3; emails listed in `MODERATOR_EMAILS` can open `/admin/stories` to review reported and hidden stories, restore false positives, clear reports, or hide content, with per-view counts, pagination, and an audit trail of moderator actions.
- Growth & Resilience Profile: a complementary 30-item assessment (growth mindset, learning agility, resilience, perseverance) with attention checks, response-quality warnings, and concrete weekly actions; results surface in the dashboard, personal profile, integrated report, and Growth Coach, which also generates a personalized 7-Day Growth Sprint.
- Energy & Lifestyle Profile: a 15-input quantitative assessment scores sleep, activity, recovery, and load against WHO and public-health reference standards, producing an Energy Index and real-world benchmark labels.
- Financial Health Profile: a 12-input quantitative assessment benchmarks emergency buffer, cashflow, protection, and long-term progress, producing a Financial Health Index, history trends, and priority improvements.
- Unified response quality: values, EQ, capability, and risk now use the same response-quality screening as the other self-report modules; objective and choice-based modules flag uniform option selection, and reports expose the stored quality warnings.
- Trackable process: lifestyle history shows energy and dimension trend curves; retakes compare with previous results; key reports open with an executive summary and advice can be added to goals in one click; the Growth Coach answers questions from the user's own data; the talent profile shows role gaps, related courses, and a two-role comparison.
- Weekly review: `/growth` guides users through a three-question weekly review and keeps past reviews, so reflection becomes a repeatable habit instead of a one-off exercise.
- Pro trial: Free users can start a 7-day full Pro trial from `/pricing`; trial status is reflected in `/api/me` and the profile overview and expires automatically.
- First-run onboarding: new users get a 3-step guide explaining the six-assessment journey, the ability map, and how insights become actions.
- Trust & compliance: `/privacy`, `/terms`, and `/data` explain local-first storage, export, deletion, and data usage in plain language; legal links are reachable from landing, login, register, pricing, and app headers.
- Methodology & validation: `/methodology` publishes construct sources, adaptation notes, scoring, validity, limitations, and references for every assessment as a public authority asset.
- Fun mini-tests: Chronotype Profile, Brain Dominance Style, and Sensory Learning Style give users light, shareable self-knowledge modules with honest "playful, not diagnostic" framing.
- Operations: server/request errors are appended to `logs/app.log`, the watchdog logs restarts, and weekly database backups are created automatically.
- Localization: integrated and mainline report long-form prose, recommendations, quality warnings, methodology panels, and assessment intros now render in Japanese; every page dictionary is audited by `scripts/check-translations.mjs`, course titles display in Japanese, and the global font stack now covers Chinese and Japanese system fonts with optimized rendering.
- UI system: cool neutral surfaces, graphite text, one cobalt interaction accent, flat borders, numbered editorial sections, and 8px maximum card radius keep dashboard, profile, assessment center, authentication, pricing, and reports consistent across languages.
- Assessment Center: `/assessments` integrates all tests into core assessments, objective lab, and self profiles with live progress and scores.
- Multi-Domain Risk Attitude: a 20-item DOSPERT-style module reports financial, health, recreational, social, and ethical risk separately.
- Cognitive Lab: an interactive objective module runs Stroop, SART, and abstract sequence reasoning tasks with response-time capture, reported as a weighted overall score.
- Critical Thinking Assessment: a Watson-Glaser-style objective module covers assumptions, deductions, inferences, and argument evaluation, with per-subtest scores and improvement advice.
- Workplace Behavior Style (DISC): a 24-pair forced-choice module measures D/I/S/C preferences and reports a dominant style, balance, and collaboration advice.
- Decision Calibration & Time Preference: an objective module measures accuracy, confidence calibration, overconfidence, and delay-discounting patience, feeding more realistic estimation and long-term planning.
- Workplace SJT: a situational judgment module scores communication, conflict, execution, collaboration, customer handling, and delegation choices against expert-consensus best answers.
- Stress & Wellbeing Profile: an adapted 30-item module measures perceived stress, life satisfaction, meaning in life, and emotional balance against published reference ranges, producing a Wellbeing Index.
- Interpersonal & Collaboration Profile: an adapted 22-item module measures four empathy dimensions and five conflict-handling styles, surfacing a dominant style and style balance for team contexts.
- Role growth paths: every talent-profile role links to `/report/talent/[roleKey]` with a bilingual 0-6 month route (foundation, practice, proof) and related courses.
- Score share card: `/profile` generates a downloadable PNG score card (成绩单分享图片卡片) with the six assessment scores, overall score, and MBTI type for sharing with friends.
- Referral invites: each user gets a personal invite link, registrations are attributed to the inviter, and the dashboard surfaces the invite count as an organic growth loop.
- Profile overview: `/profile` consolidates six assessment scores, trends, MBTI, talent matches, growth progress, and data privacy actions into a single dashboard.
- Trilingual UI (zh / en / ja) with a three-way language toggle in the header; a central Japanese catalog covers all page dictionaries and falls back to English for content libraries.
- Assessment validation: `/admin/validation` records per-assessment sample size, reliability, review status, and reviewer notes; `/methodology` publishes the same validation status publicly.
- Retest reliability: repeated assessments separated by at least 7 days are automatically paired, per-dimension Pearson correlations are averaged, and the resulting reliability/pair count is shown in `/admin/validation` and `/methodology`.
- Growth analytics: SQLite-backed analytics events power `/admin/analytics` with a signup -> core assessment -> trial -> subscription funnel, 1/7/30-day retention, and a recent-events stream; account deletion also removes analytics rows.
- Decision analytics: `/admin/analytics` also reports assessment starts/abandonment, 7-day activation, weekly signup cohorts, and course completion rankings so product decisions use retention and drop-off data.
- Proactive coach: `/dashboard` shows a prioritized Coach Insights panel generated from assessments, goals, courses, reviews, and streak data, with localized next-step nudges.
- Scaling guide: `docs/SCALING.md` and `docker-compose.postgres.yml` document the PostgreSQL migration path, cloud deployment, and backup/recovery targets while keeping SQLite local-first as the default.
- Scalability code: `src/lib/db/storage.ts` defines the storage adapter contract, and `npm run db:postgres` exports the local SQLite database to a portable JSON dump for PostgreSQL migration.
- Featured stories and monthly comparison: moderators can feature growth stories so curated cases surface first, and `/growth/report` now compares the last 30 days with the previous period.
- Character Strengths: a VIA-inspired 24-strength profile with 50 items, signature strengths, growth areas, weekly actions, methodology, trilingual pages, validation tracking, and data export.
- Feature integration: Character Strengths now feeds the Growth Coach, the proactive Coach Insights panel, the personal profile snapshot, and the assessment registry used by status/export/monthly report endpoints.
- Objective ability evidence: a four-tier evidence model (A objective, B expert-scored, C behavior signal, D self-report) powers an ability profile API, enterprise share filtering, a validation switch for enterprise reports, and three objective tasks: N-Back working memory, Processing Speed & Consistency, and Task Switching (accuracy, response time, consistency, and switch cost).
- Portfolio evidence: users can manage verifiable projects, certifications, publications, artefacts, and work samples with links, ability tags, target roles, duration, outcome keywords, and authority notes; the enterprise share page renders these with source transparency and the profile page links to the portfolio manager.
- Goal-driven journey: users choose a career goal; the dashboard shows current fit, evidence coverage, and a clear next step around that goal, while assessments, portfolio, and growth plans stay connected to the same target.
- Cognitive Profile: a combined objective report aggregates working memory, processing speed, task switching, cognitive lab, critical thinking, and decision calibration into six cognitive dimensions with trends, platform percentiles, confidence ranges, and an action panel.
- Evidence chain: enterprise share pages now connect objective task results, portfolio items, completed courses, lessons, growth reviews, and streaks into one traceable evidence chain.
- Actionable reports: a reusable report action panel adds current-level interpretation, work meaning, and add-to-goal actions to cognitive, personality, and capability reports.
- Playful growth layer: the dashboard awards ability titles and badges (Memory Craftsman, Speed Ace, Hexagon Player, and more) and shows a daily brain fact plus a one-minute retake challenge, keeping the experience light without weakening the professional core.
- Jungian Cognitive Functions: a 40-item trilingual self-report module measures eight Jungian functions (Ni, Ne, Si, Se, Ti, Te, Fi, Fe), ranks dominant/auxiliary/blind-spot functions, and connects to methodology, validation, reports, history, and data export.
- Test rigor: objective scoring tests now verify monotonicity, clamping, and 0-100 bounds for N-Back, processing speed, and task switching; the Jungian module adds item-bank coverage and ranking tests, and the migration suite covers the new schema.
- Growth timeline: a dedicated `/timeline` aggregates assessments, goals, completed courses, lessons, reviews, portfolio items, and share activity into one personal history, turning scattered data into a switching-cost asset.
- Coach weekly reports: `/growth` generates and stores a trilingual weekly coach report (active days, goals, lessons, courses, plan progress, focus, blockers, and next step); the dashboard proactive coach points to it, the AI coach context includes recent report memory, and timeline/export/restore cover the reports.
- Growth optimization: global Open Graph/Twitter metadata, `sitemap.xml`, `robots.txt`, conversion click tracking on key CTAs, an employer-view preview page, and a public validation roadmap make the product easier to discover and easier to trust.
- Monetization and discovery loop: `/report/store` supports one-time integrated-report checkout with `ReportUnlock` persistence, Stripe payment webhooks, a local unlock script, and export/restore; `/assessments/guide` plus public `/assessments/[slug]` methodology pages power SEO; the dashboard coach check-in surfaces one prioritized next step.
- Norm contribution loop: users can see their norm-contributor status and the platform contributor count in the dashboard and timeline, reinforcing the data flywheel that makes percentiles more credible over time.
- Platform evidence: a public `/evidence` page and landing band show live aggregate platform evidence (modules, samples, reviewed status, retest pairs, objective tasks, norm contributors); enterprise share pages surface the same evidence plus a create-your-own-profile CTA.
- Recruiter team workbench: `/enterprise/team` turns multiple candidate share links into a local-first team report with average fit, role distribution, cumulative evidence, candidate list, CSV export, and a clear privacy boundary.
- Candidate screening: the team workbench ranks candidates against a target role by fit, credibility, evidence, recency, or name, keeps a browser-local shortlist, highlights the role's common gaps, and exports the screened view to CSV.
- Course learning loop: course pages now show a quality promise strip, and lesson pages add start/outcome self-rating plus a spaced-review plan that links back to the weekly review.
- Unified Pro depth: the Jungian cognitive-functions report now follows the same free-conclusion / Pro-depth pattern as the cognitive profile, keeping deep interpretation and next actions behind the paid plan.
- Personal growth export: the growth timeline can download a Markdown personal growth report with progress, norm contribution, and every recorded event, turning accumulated data into a portable personal asset.
- Trial progress nudge: users on an active Pro trial see a dashboard card that summarizes what they completed during the trial and directs them to the paid plan, strengthening trial-to-paid conversion.
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Recharts, SQLite via `node:sqlite`. Canonical schema lives in `src/lib/schema.ts`; `src/lib/db.ts` applies it on startup.
- Code structure: the dashboard, profile, and Growth Coach route are split into typed dictionaries, domain libs, and section components, with conventions documented in `docs/CODE-STRUCTURE.md`.
- Growth loop: score and talent share cards plus the certificate wall now surface the personal invite link, so every share action doubles as a referral entry; invitees and inviters both get a 7-day Pro trial.
- Product polish: a persisted light/dark theme toggle covers app, landing, and public report pages; print styling is tuned for A4 PDF export with color-safe output.
- Presentation readiness: cookie consent now persists across reloads, assessment center failures expose a retry path instead of an infinite skeleton, cognitive assessment UI copy is complete in Chinese, English, and Japanese, and empty profile states lead with a concrete first action.
- Development guardrails: read `node_modules/next/dist/docs/` before Next.js changes; keep `npm run lint`, `npm test`, and `npm run build` green.

## 路线图 / Roadmap

- Keep all copy, pricing, README, and data export consistent with six assessments.
- Enforced: the 30-day cognitive retake rule is server-side for Free users; Pro bypasses it as an unlimited-retake benefit.
- **个人用户优先（当前阶段）**: role growth paths, the visual score share card (成绩单分享图片卡片), a local Growth Coach MVP with optional AI enhancement and a full trilingual profile-aware coach context, core growth mechanics (streaks, goals, course completion history), story moderation tooling, and complementary Growth & Resilience and Energy & Lifestyle profiles are live; next steps are heavier story administration, more quantitative benchmark modules, and proactive, memory-rich AI coaching. Enterprise features come after the user base grows.
- **企业端（后续阶段）**: recruiter view, candidate screening, team reports, and optional candidate lists built on top of share links.
- Add an account / profile page for plan status, export, and delete in one place.
- Docker deployment with a persistent SQLite volume and production environment docs is in place; PostgreSQL migration remains an optional later step without changing the local-first default.

- P0 engineering baseline is live: versioned schema migrations (`SchemaMigration`), a shared `node:sqlite` connection, SQLite-backed rate limiting, hardened session tokens, 8+ character passwords, and a hard 90-day share-link expiry. Assessment repositories live in `src/lib/assessment-repo.ts`, user/share/growth domain repos live under `src/lib/db/`, and assessment routes share `src/lib/assessment-route.ts` plus pure response-shaping helpers covered by `tests/route-shaping.test.mjs`.
