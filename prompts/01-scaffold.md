# 01 — Scaffold and app shell

Status: done

## Goal
A running Collabspace app with the project rules enforced, design tokens, the top navigation shell, shared UI primitives and lazy routes for the four core features.

## Decisions
- Vite + React + JavaScript, Tailwind CSS 4, static data, core screens only (Dashboard, Projects, Tasks, Chats). Chosen by the user.
- React Compiler instead of hand-written `useMemo`/`useCallback`/`memo`.
- No chart, date or utility libraries; hand-written SVG charts and `Intl` formatters instead.
- No comments in code, enforced by `scripts/check-no-comments.mjs`. Rationale lives in AGENTS.md.
- Avatars are initials on a tone color rather than photo files.
- Tokens are approximated from screenshots because the Figma file is view-only.

## Steps
1. `package.json`, `vite.config.js`, `eslint.config.js`, `jsconfig.json`, Prettier config, `.gitignore`.
2. `src/styles/index.css` — `@theme` tokens and the `scrollbar-none` utility.
3. `src/app/` — router with lazy routes, layout, route constants, fallback and 404.
4. `src/components/ui/` and `src/components/layout/` — primitives and the top nav.
5. `src/data/users.js`, `src/lib/format.js`, `src/lib/classes.js`.
6. Placeholder pages in each `src/features/<name>/`.
7. AGENTS.md, CLAUDE.md, README.md, `.claude/settings.json`, this file.

## Verification
- `npm run check` passes.
- In the browser at 1440 px and 375 px: tabs switch pages, the active tab updates, `/does-not-exist` shows the 404 page, no console errors, no horizontal page scroll.

## Result
Shipped as planned. Differences from the original plan:
- Installed versions are newer than planned: Vite 8 (Rolldown), React Router 8, ESLint 10, `@vitejs/plugin-react` 6. React Compiler is wired through `@rolldown/plugin-babel`; vendor splitting uses `codeSplitting.groups`.
- Font preloading is deferred to phase 6; Inter is self-hosted and only the latin subset is downloaded thanks to `unicode-range`.
- On phones the nav tabs move to their own full-width row so all four stay visible.

Build: each page chunk is under 1 kB gzip, the app entry 6.8 kB, `react-vendor` 98.6 kB, CSS 5.3 kB.
