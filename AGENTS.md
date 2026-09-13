<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:mindquest-vision -->
Before continuing MindQuest development, read `VISION.md`: it records the product's future goal, current state, and roadmap.
<!-- END:mindquest-vision -->

## Commands

```bash
npm run check        # lint + tests + production build
npm test             # node --test over tests/*.test.mjs
npm run lint
npm run test:e2e     # requires the app running on http://localhost:3005
npm run test:ui      # requires the app running on http://localhost:3005
```

## Development notes

- Keep `npm run lint`, `npm test`, and `npm run build` green; TypeScript is checked by the build.
- Follow `docs/CODE-STRUCTURE.md`: pages stay thin, pure logic lives in `src/lib` with `tests/*.test.mjs` coverage, dictionaries are typed `typeof <zh>`.
- Read `node_modules/next/dist/docs/` before changing Next.js APIs (this Next version has breaking changes).
- Local-first and backward compatible by default; never commit `dev.db`, `.env`, or `.auth-secret`.
- Update `README.md` and `VISION.md` when behavior changes; launch work is tracked in `docs/LAUNCH-TRACKER.md`, `docs/LAUNCH-30DAY.md`, and `docs/PRD.md`.
