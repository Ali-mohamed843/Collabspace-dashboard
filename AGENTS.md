# Collabspace

Web app for remote teams: dashboard, projects, tasks and chats in one place. Built from the "Collabspace, Team C" Figma file. Frontend only, with static data.

## Commands
- `npm run dev` — start the dev server
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint (includes the import-boundary rules)
- `npm run check:comments` — fails if any comment exists in `src/`, `vite.config.js` or `eslint.config.js`
- `npm run check` — lint, comment check and build. Must pass before any task is called done.
- `npm run format` — Prettier
- `npm run preview` — serve the production build (use it for performance checks)

## Stack and dependencies
- Vite 8 (Rolldown) with `@vitejs/plugin-react` 6. React Compiler runs through `@rolldown/plugin-babel` + `reactCompilerPreset()`.
- React 19, React Router 8 in data mode (`createBrowserRouter`, `lazy` routes). Import from `react-router`, not `react-router-dom`.
- Tailwind CSS 4 via `@tailwindcss/vite`. No `tailwind.config.js`; tokens live in `@theme` inside `src/styles/index.css`.
- `lucide-react` icons (named imports only), `clsx` (wrapped as `cx` in `src/lib/classes.js`), `@fontsource-variable/inter`.
- JavaScript only (no TypeScript). `@/` is an alias for `src/`.
- Ask before adding any dependency. Charts, dates and helpers are hand-written on purpose to keep the bundle small.

## Layout
```
src/app/            router, AppLayout (top nav) and AuthLayout (sign-in pages), route constants, fallback and 404
src/styles/         index.css — the only place tokens are defined
src/components/ui/  shared primitives, exported from ui/index.js
src/components/charts/  hand-built SVG charts; geometry in chart-geometry.js
src/components/layout/  TopNav, NavTabs, UserMenu, NavigationProgress
src/data/           shared records: users, projects, tasks, files, meetings
src/lib/            pure helpers (format.js, classes.js, collections.js)
src/features/<name>/  <Name>Page.jsx, <name>-data.js, <name>-selectors.js, components/
scripts/            node scripts runnable outside the app
prompts/            numbered feature plans
```

## Who owns what
- Route paths and nav items: `src/app/routes.js`. Never hard-code a path in a component.
- Route table and lazy loading: `src/app/router.jsx`.
- Design tokens: `src/styles/index.css` `@theme`.
- Shared records: `src/data/` — `users.js`, `projects.js` (`PROJECT_STATUS`), `tasks.js` (`TASK_STATUS`, `getProjectTasks`, `getTaskProgress`), `files.js` (file rows for `FileList`), `meetings.js`, `priority.js` (`PRIORITY`, shared by tasks and projects). Each exposes getters; lookups and groupings are built once at module level. Records used by more than one feature live here, never in a feature.
- "Today" and "now" for static data: `src/data/calendar.js` (`TODAY`, `NOW`, `isOverdue`). Don't use `new Date()` in `src/`; it disagrees with the static dates.
- Entry point: `/` redirects to `/sign-in` (a loader `redirect` in `router.jsx`, so nothing renders first). The Dashboard lives at `/dashboard`. Use `ROUTES.home` / `ROUTES.dashboard`, never the literal paths.
- Auth (`/sign-in`, `/sign-up`) is UI only: no session, no route guard, no sign-out. A valid submit navigates to `/dashboard` with `replace`. Validation rules are pure functions in `src/features/auth/auth-validation.js`; form state is `use-auth-form.js`. Real auth would replace the submit handler and add a guard — ask before adding a provider.
- Forms use `TextField` (label, icon, error with `aria-describedby`) and `Checkbox` from `src/components/ui`.
- Meetings: records, agenda and key points in `src/data/meetings.js`; week maths in `src/lib/dates.js` (pure, date keys are `YYYY-MM-DD` strings). The calendar is Mon–Fri 9:00–17:00; below `lg` it renders as a day list.
- Profile (`/profile`, opened from the top-nav avatar) shows the current user; profile-only details live in `src/features/profile/profile-data.js`, everything countable comes from shared records.
- Shared UI added for these screens: `MemberList`, `MessageBubble` (with a `children` slot), `FileCard`, `Textarea`; `Select` has `size` and `disabled`; `Avatar` has `lg`.
- Chats: the open chat is the URL (`/chats/:chatId?`, one route so the page never remounts). Sent messages are local state in `src/features/chats/use-chat-messages.js`, keyed by chat id; chat records are feature-only in `chats-data.js`.
- Detail-page tabs live in the URL (`?tab=`), validated by the feature's selector (`resolveProjectDetailTab`).
- Feature-only data (e.g. the dashboard overview series): `src/features/<name>/<name>-data.js`.
- Inside a feature, only `<name>-selectors.js` imports `@/data/*` or `*-data.js` (ESLint). Selectors derive numbers (stats, progress) from records instead of hard-coding them.
- Date and number formatting: `src/lib/format.js`. Intl formatters are created once at module level.
- Grouping and counting: `src/lib/collections.js` (`groupBy` accepts one key or an array of keys).

## Rules
- **No comments in code.** Enforced by `npm run check:comments`. Explain decisions here under "Deliberate oddities" instead.
- **Named exports only.** No `export default` in `src/` (ESLint).
- **Features never import other features**, and `src/components/` never imports features (ESLint). Shared code moves to `components/`, `data/` or `lib/`.
- **Pages call selectors and pass plain props down.** Feature components don't import selectors or data.
- **Pages are thin:** they compose feature components and pass selector results down.
- **One component per file**, PascalCase file names. Non-component files are kebab-case and named by domain (`tasks-selectors.js`, `use-chat-thread.js`).
- **A component moves to `components/ui`** only when a second feature needs it.
- **No hex codes or arbitrary Tailwind values** (`text-[#..]`, `w-[..]`) in components. Add a token to `@theme` instead.
- Use `cx()` for conditional classes. Use `Card`, `Badge`, `Avatar`, `Button`/`buttonStyles` instead of re-styling them.

## Performance rules
- Every feature page is a lazy route. Add new pages to the `PAGES` map in `src/app/router.jsx` so they are also prefetched when the browser is idle. Don't import a page statically.
- Don't add `useMemo`, `useCallback` or `memo`; React Compiler handles memoization. Keep components pure so it can. To confirm it ran, built page chunks contain `memo_cache_sentinel`.
- Lookups use `Map`s built once at module level, never `find` inside a loop or render.
- Filter inputs use `useDeferredValue`.
- Virtualize any list that can exceed about 200 rows.
- Icons: named imports from `lucide-react` only.
- Check `npm run build` output after adding code; a route chunk over ~50 kB gzip needs a reason.
- Test performance on the production build (`npm run build && npm run preview`), not the dev server, which doesn't bundle.

## How we build features
Understand → ask (options and a recommendation, batched) → write `prompts/NN-feature.md` → wait for approval → build → `npm run check` → mark the plan `Status: done` with a `## Result` → update this file by replacing outdated lines.
Small fixes skip the plan. Ask before adding a dependency or moving a responsibility between modules.

## UI rules
- The Figma file is view-only for us, so tokens are approximations from screenshots. If exact values become available, change `@theme` only.
- Desktop-first, matching the Figma frames; layouts must still work down to 360 px wide with no horizontal page scroll.
- Avatars are initials on a tone color (no photo files).

## Reporting
Done / Verified (✅/❌ with evidence, never ✅ without running it) / You need to / Notes.

## Things not to do
- Don't weaken a lint rule or the comment check to make a change pass.
- Don't edit `dist/` or `node_modules/`.
- Don't invent API calls; data is static until a backend is chosen.

## Deliberate oddities
- `vite.config.js` `codeSplitting.groups`: `react-vendor` (react, react-dom, react-router, scheduler — change rarely, so they stay cached across deploys), `icons` (all lucide icons, 3.8 kB gzip) and `app-data` (`src/data` + `src/lib`). Without the last two, the bundler made many sub-1 kB chunks, each an extra request.
- `vite.config.js` `preloadFont()` injects `<link rel="preload">` for the hashed latin Inter file at build time, so the font downloads with the HTML instead of after the CSS. It only runs in builds.
- `src/main.jsx` prefetches every page chunk after `load` when the browser is idle (`src/lib/idle.js`), and skips it when Data Saver is on.
- `src/lib/collections.js` exists instead of using `Map.groupBy`, which needs Chrome 117 / Safari 17.4; the build target is ES2022.
- Ask AI (`/ask-ai`, linked from the Dashboard card) is visual only by the user's choice: a sample conversation with every input and action disabled. There is no AI backend.
- Add Meeting, the Reports request form and Profile Settings are shown but disabled by the user's choice. Disabled controls always carry a "coming soon" label or note.
- `Gauge` draws its value with `pathLength="1"` and `strokeDasharray`, so no arc-length maths is needed.
- "Add Project" is disabled on purpose, like Ask AI: data is static until a backend exists.
- The chat thread uses a `flex-col-reverse` scroller so it stays pinned to the newest message without any scroll code.
- Layout sizes that Tailwind has no token for are `@utility` classes in `index.css` (`h-chat`, `grid-cols-chat`, `scrollbar-none`), never arbitrary values.
- The Tasks board has no drag-and-drop; it would need a dependency. Below `lg` it scrolls sideways inside its own container with scroll-snap.
- The project detail bar chart shows tasks by status (calculated) rather than the monthly bars in Figma, so no numbers are invented.
- `ProgressBar` animates `transform: scaleX` instead of `width` so updates don't trigger layout.
- `HydrateFallback` on the root route is the spinner shown while the first lazy route loads.
- `scripts/check-no-comments.mjs` uses `espree` (bundled with ESLint) so JSX is parsed correctly and strings with `//` aren't flagged.
- On this machine Node 26 sometimes crashes with OOM / "insufficient system resources", and npm fails with ENOSPC, when C: is full (the page file and npm cache live there). Free space on C: and rerun; it isn't a code error. `node node_modules/<tool>/...` runs a tool without npm's cache writes.
- `src/lib/format.js` parses date-only strings (`YYYY-MM-DD`) as local dates; `new Date('YYYY-MM-DD')` would be UTC and show the previous day west of UTC.
