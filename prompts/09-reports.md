# 09 — Reports

Status: done

## Goal
The Figma "Reports" page: three rate cards, three charts and the "Submit a detailed report" form.

## What Figma shows
- Rate cards: Task Completion Rate, Projects Completion Rate, Teams Activity Rate, each with a change from last month.
- "Task Completion Time vs Deadline" bar chart, "Projects Progress" area chart with a project filter, "Worker Activity Rate" line chart with a Monthly picker.
- "Submit a detailed report": report type, note, start date, end date, Submit.

## Decisions
- Route `/reports`; add "Reports" to the top nav after Meetings, as in Figma.
- Rates are calculated from the shared records where possible: task completion from tasks, project completion from projects, team activity from assigned vs completed tasks. Month-by-month series that the records can't provide live in `src/features/reports/reports-data.js`.
- Charts reuse `BarChart` and `LineChart`. `LineChart` gains a `tone` prop so "Projects Progress" can be green as in Figma. The project filter works (same pattern as the Dashboard overview). The "Monthly" picker shows Monthly only.
- The report form is shown with all its fields, but they and Submit are disabled ("coming soon"), per your choice. The shared `TextField`, `Select` and a new `Textarea` primitive get a `disabled` style.
- Cards stack on phones; charts keep their aspect ratio.

## Steps
1. `src/features/reports/` — `reports-data.js`, `reports-selectors.js`, `ReportsPage.jsx`, `components/` (`RateCard`, `CompletionTimeCard`, `ProjectsProgressCard`, `WorkerActivityCard`, `ReportRequestForm`).
2. `src/components/charts/LineChart.jsx` — `tone` prop. `src/components/ui/Textarea.jsx`.
3. Routes, router, nav item, `eslint.config.js` (add `reports`).

## Verification
- `npm run check` passes.
- Rates match the Dashboard numbers; the project filter redraws the area chart; form controls are disabled; 1440 px and 375 px with no overflow; no console errors.

## Result
Shipped as planned. Reports added to the top nav. Rates are calculated: task completion 38% (matches the Dashboard), project completion 20%, team activity 70%. `LineChart` gained `tone` and `area` props; `BarChart` now uses the same 640×200 drawing size as `LineChart` so their text renders at the same scale side by side. New `Textarea` primitive; `TextField` and `Select` have disabled styles; `Select` gained a `size` prop.

Verified: `npm run check` passes. The project filter redraws the progress chart; all five form controls are disabled; 375 px with no overflow; no console errors. Bundle: 2.6 kB gzip.
