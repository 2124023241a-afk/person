# MindQuest Code Structure

MindQuest is a Next.js 16 App Router project. Keep the three rules below in mind when adding features:

1. Pages stay thin: fetch/load state, then compose section components.
2. Domain logic lives in `src/lib` as pure functions with `.test.mjs` coverage.
3. Dictionaries and shared types live in `src/lib`, not inside page files.

## Main directories

- `src/app` - routes, page composition, and API route handlers only.
- `src/components` - reusable and page-section components.
- `src/lib` - scoring, reports, coach logic, repositories, i18n dictionaries, and shared types.
- `src/lib/db` - domain repos split by area (users, growth, share, portfolio, validation, storage).
- `tests` - Node built-in test runner suites for `src/lib`.
- `scripts` - operational helpers and smoke tests.

## Refactored hot spots

### Dashboard

`src/app/dashboard/page.tsx` only owns data loading and local interactions. Sections live under `src/components/dashboard/`:

- `dashboard-hero.tsx` - greeting, goal, trial, stats.
- `dashboard-today.tsx` - today card and proactive coach.
- `dashboard-more-tools.tsx` - daily reset, reminders, invite.
- `dashboard-overview.tsx` - core, lab, archive, fun cards.
- `dashboard-quick-links.tsx` - navigation shortcuts.

Dictionaries live in `src/lib/dashboard-strings.ts`; API types live in `src/lib/dashboard-types.ts`.

### Profile

`src/app/profile/page.tsx` owns data and account actions. Sections live under `src/components/profile/`:

- `profile-hero.tsx` - header, radar, strengths/gaps, snapshot, stats.
- `profile-test-hub.tsx` - core, lab, archive, fun test cards.
- `profile-actions.tsx` - talent, growth, share card, portfolio, norms, privacy, password.

Dictionaries live in `src/lib/profile-strings.ts`; API types live in `src/lib/profile-types.ts`.

### Growth Coach

The coach route is intentionally thin:

- `src/app/api/growth/coach/route.ts` - auth, rate limit, HTTP response.
- `src/lib/coach-state.ts` - loads user data and builds the LLM context.
- `src/lib/coach-reply.ts` - rule-based answers and suggestions, covered by tests.
- `src/lib/coach-llm.ts` - optional LLM call and prompt.

### Growth page

`src/app/growth/page.tsx` owns data loading and interaction handlers. Sections live under `src/components/growth/`:

- `growth-overview.tsx` - stats, next lesson, coach focus, coach Q&A.
- `growth-routines.tsx` - weekly review, 7-day sprint, goals.
- `growth-content.tsx` - recommended courses, growth stories, story form, notes.

Dictionaries live in `src/lib/growth-strings.ts`; shared types live in `src/lib/growth-types.ts`.

### Integrated report

`src/app/report/integrated/page.tsx` is a thin data/loading shell. Sections live under `src/components/report/`:

- `integrated-overview.tsx` - header, TOC, summary, persona, pillars, resilience, themes.
- `integrated-details.tsx` - growth plan, strengths/gaps, advice, resources, locked/missing states, disclaimer.

Dictionaries live in `src/lib/integrated-report-strings.ts`.

### Talent report

`src/app/report/talent/page.tsx` owns data loading and share-link state. Sections live under `src/components/report/`:

- `talent-overview.tsx` - header, strengths/gaps, top role, directions, gap plan, comparison, ranking, courses.
- `talent-actions.tsx` - share card, share controls, print, methodology.

Dictionaries live in `src/lib/talent-report-strings.ts`.

## Conventions for new modules

- Add a new assessment by following `assessment-repo` + `assessment-route` + `route-shaping` instead of duplicating handlers.
- Add a new dashboard/profile section as a component in the matching directory, with props typed from `src/lib/*-types.ts`.
- Keep translation dictionaries in `src/lib`, typed with `typeof <zh>` so en/ja cannot drift.
- Keep pure logic in `src/lib` and add at least one `tests/*.test.mjs` file when it has branching behavior.
- Run `npm run check`, `npm run test:e2e`, and `npm run test:ui` before committing.

## Storage status

SQLite is the only implemented provider. `DATABASE_URL` pointing at an external provider makes the app fail fast; see `docs/SCALING.md` before starting PostgreSQL work.
