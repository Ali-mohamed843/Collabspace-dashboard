# 02 — Dashboard

Status: done

## Goal
The Dashboard from the Figma "UI Design" page: four stat cards, a project overview chart, active projects, recent files, my tasks, team progress, upcoming meetings and an Ask AI card.

## Decisions
- Shared domain data moves to `src/data/` (projects, tasks, files, meetings, users). Dashboard, Projects and Tasks all read the same records, so numbers agree across screens. `src/features/dashboard/dashboard-data.js` holds only dashboard-specific data (the monthly overview series).
- Stats, project progress and team progress are derived from tasks in `dashboard-selectors.js`, not hard-coded.
- Inside a feature, only `*-selectors.js` may import `@/data/*` (ESLint). Components get plain props.
- Charts are hand-built SVG in `src/components/charts/` with geometry in pure functions (`chart-geometry.js`).
- The Ask AI card is visual only, with its input disabled and marked "coming soon", because there is no AI backend.
- The overview chart's project filter works on static per-project series; the "This year" range is a fixed label.

## Steps
1. `src/data/projects.js`, `tasks.js`, `files.js`, `meetings.js` — records plus getters (Maps built once).
2. `eslint.config.js` — restrict `@/data/*` to selectors inside features.
3. `src/components/charts/` — `chart-geometry.js`, `LineChart.jsx`, `Gauge.jsx`, `index.js`.
4. `src/features/dashboard/` — `dashboard-data.js`, `dashboard-selectors.js`, `DashboardPage.jsx`, `components/*Card.jsx`.

## Verification
- `npm run check` passes.
- At 1440 px the layout matches the Figma dashboard (4 stats / overview + projects + files / tasks + teams + meetings + Ask AI). At 375 px cards stack with no horizontal scroll.
- Changing the overview project filter redraws the chart. No console errors.

## AGENTS.md updates
- Who owns what: shared records in `src/data/`; feature selectors are the only feature files that import them.
- Layout: `src/components/charts/` exists.

## Result
Shipped as planned. Additions beyond the plan:
- `src/lib/collections.js` (`groupBy`, `countWhere`) instead of `Map.groupBy`, which needs Chrome 117 / Safari 17.4.
- New shared primitives: `Select` (Projects will reuse it) and `TextLink`.
- ESLint now also blocks `src/components/**` from importing features.
- Two tasks were adjusted so stats read 6 / 9 / 9 / 38% instead of an identical 8 / 8 / 8.

Verified: `npm run check` passes; at 1440 px the grid matches the Figma dashboard; at 375 px cards stack with no overflow; the overview filter redraws the chart; no console errors. Dashboard chunk is 8.4 kB gzip including both charts.

Follow-ups: the `BarChart` for the project detail page comes in phase 3.
