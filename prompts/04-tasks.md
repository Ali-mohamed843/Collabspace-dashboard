# 04 — Tasks board

Status: done

## Goal
The Tasks page from Figma: a Kanban board with To Do, In Progress, In Review and Completed columns, plus filters.

## Decisions
- Cards come from the shared task records in `src/data/tasks.js`, so counts match the Dashboard and project pages.
- Filters: search (title and project name, using `useDeferredValue`), project, priority, and an "Only my tasks" toggle. Filters are local state.
- Card content: title, project, priority badge, progress bar, due date and assignee avatars. Overdue open tasks show the due date in red, measured against a fixed "today" in `src/data/calendar.js` so the static data stays meaningful.
- No drag-and-drop (it would need a dependency). The board is read-only.
- Desktop shows four equal columns. Below `lg` the board scrolls sideways inside its container with scroll-snap, and the page itself does not scroll sideways.
- Empty columns show a short "No tasks" message instead of collapsing.
- The task cards are prepared once at module level (with lowercase search text), so filtering only runs `filter` on ready-made objects.

## Steps
1. `src/data/calendar.js` — `TODAY` and `isOverdue`.
2. `src/features/tasks/tasks-selectors.js`.
3. `src/features/tasks/components/` — `TaskFilters.jsx`, `KanbanBoard.jsx`, `KanbanColumn.jsx`, `TaskCard.jsx`.
4. `src/features/tasks/TasksPage.jsx`.
5. `src/components/ui/Toggle.jsx` if no existing primitive fits the "Only my tasks" switch.

## Verification
- `npm run check` passes.
- Column counts add up to 24; each filter narrows the cards; an empty result shows an empty state.
- 1440 px shows four columns; at 375 px the board scrolls inside its container with no page overflow; no console errors.

## AGENTS.md updates
- `src/data/calendar.js` owns "today" for static data.

## Result
Shipped as planned, including the new `Toggle` primitive (`role="switch"`). Cards are sorted by priority, then due date. One task's due date (t-21) was moved before `TODAY` so the overdue state has data to show.

Verified: `npm run check` passes. Columns read 6 / 6 / 3 / 9 = 24 and match the Dashboard; project, priority, "Only my tasks" and search filters narrow the cards; empty columns show "No tasks"; no matches shows "No tasks found"; the overdue card shows "Overdue · Dec 8" in red. At 1440 px four columns; at 375 px the board scrolls inside its area with scroll-snap and the page does not overflow.

Bundle: Tasks page 3.3 kB gzip.
