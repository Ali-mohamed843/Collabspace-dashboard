# 03 — Projects

Status: done

## Goal
The "All Projects" table and the project detail page ("Alpha" in Figma) with Overview, Tasks, Team and Files tabs.

## Decisions
- Detail route is `/projects/:projectId`, lazy-loaded like the others. An unknown id shows an empty state with a link back.
- The active detail tab lives in the URL (`?tab=tasks`) so it survives reloads and can be shared.
- List filters (search, status, priority, sort) are local state; search uses `useDeferredValue`.
- The detail bar chart shows the project's tasks by status, calculated from real task records, instead of an invented monthly series.
- Priority labels and tones move from `src/data/tasks.js` to `src/data/priority.js` (`PRIORITY`), because projects use them too.
- The file row used by the dashboard and project detail is promoted to `src/components/ui/FileList.jsx`, since two features now need it.
- "Add Project" is shown but disabled ("coming soon"), the same way Ask AI is, because data is static.
- On small screens the table scrolls sideways inside its card; the page itself never does.

## Steps
1. `src/data/priority.js`; update `tasks.js` and the dashboard selectors.
2. `src/components/ui/FileList.jsx`; dashboard `RecentFilesCard` uses it.
3. `src/components/charts/BarChart.jsx`.
4. `src/features/projects/projects-selectors.js`.
5. `ProjectsPage.jsx` + `components/ProjectFilters.jsx`, `ProjectsTable.jsx`.
6. `ProjectDetailPage.jsx` + `components/ProjectHeader.jsx`, `ProjectOverviewTab.jsx`, `ProjectTasksTab.jsx`, `ProjectTeamTab.jsx`, `ProjectFilesTab.jsx`.
7. `src/app/router.jsx` — add the detail route.

## Verification
- `npm run check` passes.
- Search, status, priority and sort filters change the rows; an empty result shows an empty state.
- Clicking a project opens its detail page; tabs switch and update `?tab=`; reload keeps the tab; `/projects/unknown` shows the not-found state.
- 1440 px and 375 px: no page overflow, no console errors.

## AGENTS.md updates
- Who owns what: `src/data/priority.js`; `FileList` in ui; detail tab in URL.

## Result
Shipped as planned. Additions beyond the plan:
- `src/data/tasks.js` now owns `getProjectTasks`, `getTasksByAssignee`, `getTaskProgress` and `isCompleted`; `src/data/files.js` owns the file-row mapping (`getRecentFileRows`, `getProjectFileRows`, `countProjectFiles`). Dashboard selectors were simplified to use them.
- `Card` gained a `padded` prop; `pluralize` added to `lib/format.js` (Intl.PluralRules).
- `Avatar` shows one initial at `xs` size and exposes the name as an accessible label.

Verified: `npm run check` passes. In the browser: status, priority, sort and search filters (search also matches descriptions); empty state; opening Alpha; all four tabs update `?tab=`; reload keeps the tab; `/projects/unknown` shows "Project not found"; the Dashboard still renders every card after the refactor; at 375 px only the table scrolls, never the page.

Bundle: Projects list 2.3 kB gzip, detail 3.3 kB, Dashboard dropped to 4.9 kB because charts and task data are now shared chunks.
