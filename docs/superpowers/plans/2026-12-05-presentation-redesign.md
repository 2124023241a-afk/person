# MindQuest Presentation Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make MindQuest visually coherent and functionally presentable across public, assessment, dashboard, and report surfaces.

**Architecture:** Keep the existing Next.js App Router and domain logic. Replace the global dark-glass visual language with a light-first research-editorial system, then refactor page shells and shared components around that system. Fix presentation-blocking behavior with focused tests before changing production code.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Lucide, Node test runner, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-05-presentation-redesign-design.md`

## Global Constraints

- Keep `npm run lint`, `npm test`, and `npm run build` green.
- Read `node_modules/next/dist/docs/` before changing Next.js APIs.
- Preserve local-first storage and backward compatibility.
- Do not commit `dev.db`, `.env`, `.auth-secret`, screenshots, or temporary QA scripts.
- Use one cobalt accent for primary actions; semantic colors only for status.
- Do not introduce new runtime dependencies.
- Keep content text at 14px or larger and supporting UI text at 12px or larger.

---

### Task 1: Cookie Consent Persistence

**Files:**
- Modify: `src/lib/analytics-consent.ts`
- Modify: `src/components/cookie-consent.tsx`
- Create: `tests/analytics-consent.test.mjs`

**Interfaces:**
- Produces: `parseAnalyticsConsent(raw: string | null): "accepted" | "declined" | null`
- Produces: `analyticsConsentStore` with persistence-compatible parsing.

- [ ] **Step 1: Write the failing test**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { parseAnalyticsConsent } from "../src/lib/analytics-consent.ts";

test("analytics consent accepts serialized and legacy values", () => {
  assert.equal(parseAnalyticsConsent('"accepted"'), "accepted");
  assert.equal(parseAnalyticsConsent("accepted"), "accepted");
  assert.equal(parseAnalyticsConsent('"declined"'), "declined");
  assert.equal(parseAnalyticsConsent("declined"), "declined");
  assert.equal(parseAnalyticsConsent("unknown"), null);
});
```

- [ ] **Step 2: Run the test and verify it fails**

Run: `npm test -- tests/analytics-consent.test.mjs`

Expected: FAIL because `parseAnalyticsConsent` is not exported.

- [ ] **Step 3: Implement the parser**

```ts
export function parseAnalyticsConsent(raw: string | null): "accepted" | "declined" | null {
  if (raw === "accepted" || raw === "declined") return raw;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    return parsed === "accepted" || parsed === "declined" ? parsed : null;
  } catch {
    return null;
  }
}
```

- [ ] **Step 4: Run the test and verify it passes**

Run: `npm test -- tests/analytics-consent.test.mjs`

Expected: PASS.

- [ ] **Step 5: Refine the banner**

Change the fixed banner to a compact bottom bar with a labelled region, 44px action buttons, and no pointer interception outside the bar. Keep accept/decline copy and privacy link.

- [ ] **Step 6: Run lint and the full test suite**

Run: `npm run lint && npm test`

Expected: PASS.

### Task 2: Global Design Tokens and Theme

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`
- Modify: `src/lib/theme.ts`
- Modify: `src/components/theme-toggle.tsx`
- Modify: `src/components/providers.tsx`

**Interfaces:**
- Produces: `--mq-*` tokens for background, surface, text, muted text, border, accent, positive, warning, danger, radius, and motion.
- Produces: light-first default theme with stored dark preference preserved.

- [ ] **Step 1: Add token tests where pure logic exists**

Add a test asserting the persisted theme parser accepts `"light"` and `"dark"` and rejects unknown values by exporting a small parser from `src/lib/theme.ts`.

- [ ] **Step 2: Run the theme test and verify it fails**

Run: `npm test -- tests/theme.test.mjs`

Expected: FAIL because the parser is missing.

- [ ] **Step 3: Implement the theme parser and default**

Use light as the no-preference default. Stored `"dark"` remains dark.

- [ ] **Step 4: Replace global visual tokens**

Set cool white backgrounds, graphite text, cobalt focus and action color, 8px radii, flat borders, and accessible muted text. Remove ambient gradients and glass effects from primary surfaces.

- [ ] **Step 5: Verify desktop and mobile with Playwright screenshots**

Capture `/`, `/dashboard`, `/assessments`, and `/report/preview` at 1440px and 390px.

### Task 3: App Shell and Authentication Surfaces

**Files:**
- Modify: `src/components/app-header.tsx`
- Modify: `src/app/login/page.tsx`
- Modify: `src/app/register/page.tsx`
- Modify: `src/app/pricing/page.tsx`

**Interfaces:**
- Consumes: global theme tokens.
- Produces: max-width navigation, single primary CTA, mobile-safe menu, and consistent form shell.

- [ ] **Step 1: Add UI smoke assertions**

Extend `scripts/ui-smoke.mjs` to assert the logged-in header contains the dashboard navigation and the mobile menu button at 390px, and that no primary CTA wraps outside its container.

- [ ] **Step 2: Run the smoke test and verify it fails on the new assertion**

Run the app and `npm run test:ui`.

Expected: FAIL on the new mobile header assertion.

- [ ] **Step 3: Refactor the header**

Reduce desktop nav to Dashboard, Assessments, Growth, Profile. Move Plan, Talent, and Evidence into contextual or account navigation. Make mobile actions 44px.

- [ ] **Step 4: Refactor login and registration**

Use a two-column public shell on desktop with a short product reminder and a clean form. On mobile, stack the form first.

- [ ] **Step 5: Refactor pricing**

Keep the existing plan logic, but reduce the visual weight of feature lists and make the Pro action hierarchy explicit.

### Task 4: Public Landing

**Files:**
- Modify: `src/components/landing/authority-landing.tsx`
- Modify: `src/components/landing/landing-data.ts`
- Modify: `src/components/landing/landing-footer.tsx`
- Modify: `src/components/landing/platform-evidence-band.tsx`

**Interfaces:**
- Consumes: theme tokens and existing language dictionaries.
- Produces: report-first hero and open-band section rhythm.

- [ ] **Step 1: Add visual smoke assertions**

Assert the landing page contains one `h1`, no fixed cookie overlay after consent, and no hero element with a bounding box that intersects the headline.

- [ ] **Step 2: Run the smoke test and verify it fails**

Run: `npm run test:ui`

Expected: FAIL on hero intersection.

- [ ] **Step 3: Replace the hero**

Use a two-column layout. Left: headline, one paragraph, CTA pair, and three plain facts. Right: report preview with one score panel and one dimension list.

- [ ] **Step 4: Replace the assessment card grid**

Use a numbered 2x3 list with dividers, not six floating cards.

- [ ] **Step 5: Refactor evidence and final CTA bands**

Keep real platform counts, use rules and plain typography, and remove decorative gradients.

### Task 5: Dashboard First View

**Files:**
- Modify: `src/components/dashboard/dashboard-hero.tsx`
- Modify: `src/components/dashboard/dashboard-today.tsx`
- Modify: `src/components/dashboard/dashboard-overview.tsx`
- Modify: `src/components/dashboard/dashboard-quick-links.tsx`
- Modify: `src/components/dashboard/dashboard-more-tools.tsx`
- Modify: `src/components/proactive-coach-panel.tsx`
- Modify: `src/components/dashboard/coach-checkin-card.tsx`

**Interfaces:**
- Consumes: `OverviewData` unchanged.
- Produces: one primary next action, secondary stats, collapsible tools.

- [ ] **Step 1: Add a dashboard smoke check**

Assert the first viewport contains exactly one primary-filled link with the expected next-assessment destination for a new account.

- [ ] **Step 2: Run the smoke check and verify it fails**

Expected: more than one primary CTA or duplicate destination.

- [ ] **Step 3: Refactor dashboard hierarchy**

Move goal choice and the 5-minute next action into one primary band. Demote stats to a compact rule-separated row. Keep coach secondary until core progress exists.

- [ ] **Step 4: Flatten inventory cards**

Use a list with progress and labels. Remove rainbow icon tiles.

- [ ] **Step 5: Verify new and populated states**

Check a new account and a seeded/Pro account if available.

### Task 6: Assessment Center Failure and Journey

**Files:**
- Modify: `src/app/assessments/page.tsx`
- Create: `src/lib/assessment-overview-state.ts`
- Create: `tests/assessment-overview-state.test.mjs`

**Interfaces:**
- Produces: `resolveOverviewResponse(status: number, ok: boolean): "redirect" | "retry" | "ready"`
- Produces: explicit loading, unauthorized, error, and ready UI.

- [ ] **Step 1: Write the failing response-state test**

```js
test("assessment overview routes unauthorized users to login", () => {
  assert.equal(resolveOverviewResponse(401, false), "redirect");
});
```

- [ ] **Step 2: Run the test and verify it fails**

Expected: FAIL because the helper is missing.

- [ ] **Step 3: Implement the helper and page states**

401 redirects to login, non-OK responses show retry, and malformed payloads show retry.

- [ ] **Step 4: Replace the card wall**

Render core assessments as a journey list with a large recommended next action above it. Keep lab, profile, and fun tests as grouped rows.

### Task 7: Assessment Shell and Cognitive Japanese

**Files:**
- Modify: `src/app/assessment/big-five/take/page.tsx`
- Modify: `src/app/assessment/cognitive/take/page.tsx`
- Modify: `src/app/assessment/cognitive/page.tsx`
- Modify: `src/components/test-progress.tsx`
- Modify: `src/components/question-nav.tsx`

**Interfaces:**
- Consumes: existing assessment data and routes.
- Produces: consistent shell, progress, error, and resume behavior.

- [ ] **Step 1: Add a cognitive localization test**

Assert the cognitive page copy map exports zh, en, and ja dictionaries.

- [ ] **Step 2: Run the test and verify it fails**

Expected: FAIL because the Japanese dictionary is incomplete.

- [ ] **Step 3: Add Japanese copy**

Translate intro, phases, retake, submit failure, and exit copy.

- [ ] **Step 4: Unify the assessment shell**

Use `AppHeader`, a centered content column, visible progress, answer controls that are at least 44px, and clear previous/next/submit states.

### Task 8: Profile and Report Presentation

**Files:**
- Modify: `src/components/profile/profile-hero.tsx`
- Modify: `src/components/profile/profile-test-hub.tsx`
- Modify: `src/app/report/preview/page.tsx`
- Modify: `src/components/report-summary.tsx`
- Modify: `src/components/report-toc.tsx`

**Interfaces:**
- Consumes: existing report data.
- Produces: editorial report hierarchy and meaningful empty states.

- [ ] **Step 1: Add empty-profile smoke checks**

Assert the profile page contains a first-assessment CTA and a visible explanation when no core assessment is complete.

- [ ] **Step 2: Run the check and verify it fails**

Expected: blank radar dominates without an actionable empty state.

- [ ] **Step 3: Refactor the empty profile**

Replace the blank radar with a structured “what will appear here” panel and a primary first-assessment CTA.

- [ ] **Step 4: Refactor report preview**

Put summary and next action before the chart. Use tables/lists for dimensions and make buttons wrap safely on mobile.

### Task 9: Full Verification

**Files:**
- Modify: `README.md`
- Modify: `VISION.md`

**Interfaces:**
- None.

- [ ] **Step 1: Run lint and tests**

Run: `npm run lint && npm test`

- [ ] **Step 2: Run production build**

Run: `npm run build`

- [ ] **Step 3: Run API and UI smoke tests**

Start `npm run dev`, then run `npm run test:e2e && npm run test:ui`.

- [ ] **Step 4: Run Playwright visual QA**

Capture desktop and mobile screenshots for landing, dashboard, assessments, report preview, login, pricing, and profile.

- [ ] **Step 5: Write the fidelity ledger**

Compare against the design spec on typography, palette, spacing, container model, first-viewport hierarchy, mobile behavior, and interaction states.

- [ ] **Step 6: Update product documentation**

Record the presentation redesign and functional fixes in `README.md` and `VISION.md`.
