# 06 — Performance pass and close-out

Status: done

## Goal
Run the perf-optimizer scan over the finished app, fix what it confirms, finish the deferred font preload, and close out the build.

## Decisions
- Lean mode: only the static scanner and the production build output, no Lighthouse or profilers (not requested).
- Each scanner lead is checked in context before changing anything.
- Font preload: a small Vite plugin in `vite.config.js` adds `<link rel="preload">` for the hashed latin Inter file at build time, so the browser starts fetching the font with the HTML instead of after the CSS.
- No commit or branch is created; the user has not asked for commits. Every change is small and listed in the Result.

## Steps
1. `python -I <perf-optimizer>/scripts/static_scan.py .`
2. Read and fix confirmed leads.
3. `vite.config.js` — font preload plugin.
4. `npm run check`; review chunk sizes.
5. Browser pass over every screen at 1440 px and 375 px; check the preload tag in the built HTML.

## Verification
- `npm run check` passes.
- `dist/index.html` contains one preload for the latin Inter font.
- Every screen renders with no console errors.

## Result
Scanner: 8 leads, all false positives in context. `Map.get` inside `getUsers`; `includes` on 1–5-item assignee arrays; substring search inside one precomputed string; `find` over the 5 fixed chart step sizes; a regex filter in the build script. No code change needed for them.

Checked by hand: React Compiler is active, since every page chunk contains `memo_cache_sentinel`.

Changes:
- `vite.config.js` — `preloadFont()` plugin adds `<link rel="preload">` for the latin Inter file at build time (finishes the item deferred in phase 1).
- `src/app/router.jsx` — page imports live in one `PAGES` map; `prefetchPages()` loads every page chunk.
- `src/lib/idle.js` + `src/main.jsx` — after `load`, pages prefetch when the browser is idle (`requestIdleCallback`, with a timeout fallback for Safari), skipped when Data Saver is on.
- `vite.config.js` — `icons` and `app-data` chunk groups; 18 chunks became 13, with no chunks under 0.8 kB.

Verified on the production build (`vite preview`):
- `npm run check` passes.
- Font is requested by the preload link at 77 ms; only the latin subset downloads.
- All four other pages are fetched in the background right after load, so the first click on any tab needs no download.
- `/`, `/projects`, `/projects/p-alpha`, `/tasks`, `/chats`, `/chats/c-ramzy` and an unknown path render at 1440 px and 375 px with no page overflow and no console messages.

Final sizes (gzip): react-vendor 99.0 kB (cached across deploys), app entry 6.9 kB, icons 3.8 kB, shared data 3.1 kB, charts 2.7 kB, CSS 6.9 kB; pages 2.0–5.6 kB each.

Left for later, not done: no commit was made, because none was requested.
