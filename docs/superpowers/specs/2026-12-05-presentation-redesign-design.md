# MindQuest Presentation Redesign Design

## Goal

Raise MindQuest to a coherent, demo-ready product that can be shown to ordinary users, partners, reviewers, and prospective customers without explaining away unfinished UI or broken states.

## Audience

- First-time users evaluating whether the assessments are credible and useful.
- Returning users who need a clear next action rather than a feature inventory.
- Employers or partners opening a shared report.
- Reviewers, investors, or portfolio visitors judging execution quality.

## Design Direction

MindQuest adopts a research-editorial product style instead of the current AI-style dark glass dashboard.

The visual system is:

- Light-first, with a complete dark theme.
- Cool white and graphite neutrals instead of tinted cream or navy glass.
- One cobalt primary accent. Green, amber, and red are reserved for status.
- Open bands, rules, lists, and asymmetric grids instead of repeated rounded cards.
- Display headings use a restrained editorial serif fallback only where they carry the page. Product controls remain in Geist.
- Content text starts at 14px; secondary labels do not fall below 12px.
- Corner radii are capped at 8px for cards and controls.
- Motion is limited to 180-260ms opacity and translate transitions.

## Information Architecture

### Public landing

The first viewport contains:

- Quiet navigation with brand, evidence, methodology, pricing, sign-in, and one primary CTA.
- A direct headline explaining the product outcome.
- A real report-preview composition on the right, not a decorative background chart.
- One primary CTA, one secondary report CTA, and one tertiary demo link.

Downstream sections are:

1. Six assessment pillars.
2. How evidence becomes a report and action plan.
3. Credibility and platform evidence.
4. Final registration CTA.

### App shell

- Desktop navigation shows the essential destinations only.
- Mobile header keeps brand, menu, language, theme, and the current page action.
- Primary controls have at least a 44px touch area.
- Current route is clear without a glowing underline.

### Dashboard

- The first task is visually dominant.
- Stats and assessment inventory are secondary.
- Coach and daily tools move behind clear progressive disclosure.
- Empty accounts receive a useful starting path instead of repeated empty cards.

### Assessment center

- The recommended next assessment is the primary action.
- Core assessments are presented as a journey list with progress.
- Lab, self-profile, and fun tests are grouped below and remain easy to scan.
- API failure and unauthorized states render a useful recovery view instead of an infinite skeleton.

### Assessment taking

- Big Five, Cognitive, and objective task flows share the same shell pattern.
- Every flow clearly communicates progress, autosave, exit, resume, submit failure, and retry.
- Language coverage is not shown as complete when a flow lacks Japanese copy.

### Reports and profile

- Reports read like an editorial document with a summary, evidence, interpretation, limitations, and next action.
- Empty profile states explain what will appear, what to do first, and why it matters.
- Charts are subordinate to the interpretation.

## Functional Requirements

- Cookie consent persists across reloads and never traps pointer interaction.
- Assessment center handles 401, network failure, and malformed data.
- All primary forms expose inline errors and loading/failed states.
- No primary interaction depends on a dead link or inert control.
- Keyboard focus is visible on all controls.
- Mobile layouts have no horizontal overflow or wrapped primary CTA labels.

## Accessibility

- Body text contrast targets WCAG AA.
- Minimum visible support text is 12px.
- Buttons and links have 44px minimum touch targets on mobile.
- Reduced motion and reduced transparency remain supported.
- The cookie banner has a labelled region and keyboard-operable actions.

## Testing

- Unit tests cover consent parsing, assessment overview response states, and any extracted presentation logic.
- Lint and the full Node test suite pass.
- Production build passes.
- API and UI smoke tests pass against port 3005.
- Playwright checks desktop and 390px mobile screenshots for landing, dashboard, assessment center, and reports.
- Browser QA verifies cookie persistence, assessment navigation, theme switching, and mobile menu.

## Non-goals

- Replacing the framework or storage layer.
- Adding new assessment domains.
- Rewriting report scoring logic.
- Changing billing or plan semantics.
