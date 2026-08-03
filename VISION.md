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
- Role growth paths: every talent-profile role links to `/report/talent/[roleKey]` with a bilingual 0-6 month route (foundation, practice, proof) and related courses.
- Profile overview: `/profile` consolidates six assessment scores, trends, MBTI, talent matches, growth progress, and data privacy actions into a single dashboard.
- Trilingual UI (zh / en / ja) with a three-way language toggle in the header; a central Japanese catalog covers all page dictionaries and falls back to English for content libraries.
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Recharts, SQLite via `node:sqlite`. Canonical schema lives in `src/lib/schema.ts`; `src/lib/db.ts` applies it on startup.
- Development guardrails: read `node_modules/next/dist/docs/` before Next.js changes; keep `npm run lint`, `npm test`, and `npm run build` green.

## 路线图 / Roadmap

- Keep all copy, pricing, README, and data export consistent with six assessments.
- Enforced: the 30-day cognitive retake rule is server-side for Free users; Pro bypasses it as an unlimited-retake benefit.
- **个人用户优先（当前阶段）**: role growth paths, a visual score share card (成绩单分享图片卡片), an AI growth coach, and growth mechanics (streaks, goals, course completion history, light moderation for stories). Enterprise features come after the user base grows.
- **企业端（后续阶段）**: recruiter view, candidate screening, team reports, and optional candidate lists built on top of share links.
- Add an account / profile page for plan status, export, and delete in one place.
- Prepare optional cloud deployment (PostgreSQL migration, environment config) without changing the local-first default.
