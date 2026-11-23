# 13 — Dashboard from the API

Status: done

## Goal
Every Dashboard card shows live data from the API for the signed-in user. Nothing on the page is static any more except the Ask AI card.

## Decisions
- Data: `GET /dashboard` plus `GET /auth/profile/tasks` (for My Tasks), loaded in parallel by a route loader (`dashboard-loaders.js`). Selectors turn the raw responses into the props the cards already take. Field reference: `prompts/api-shapes.md`.
- Stat cards: Pending, In Progress (in progress + in review), Completed, Completion rate. The caption under each is real: "27.6% of 192 tasks", "90 of 192 tasks done". The fake "+3 since last week" trends are removed.
- Project overview chart: completed tasks per month this year. "All projects" comes from the dashboard response; choosing a project loads that project's monthly chart from `GET /projects/:id/overview` through a fetcher (no full page reload). Filter options are the active projects.
- Active Projects: name, progress bar, completed/total tasks from the API.
- Recent Files: latest files with uploader and date. Download stays for the Files phase (the download URL needs the Bearer token).
- My Tasks: only your open tasks (not completed), soonest due first, up to 4. The per-task progress bar becomes a status badge (the API has no per-task progress). Tasks with no due date say so.
- Teams: your teams with member and project counts.
- Upcoming meetings: title, date, time, participants. "Join" opens the meeting's `meeting_link` in a new tab (https only). Meeting detail pages are still static until the Meetings phase.
- Avatars show the photo when `avatar_url` exists, initials when it is missing or fails to load (all screens).
- Empty lists show a short "nothing yet" line inside the card.
- 401 in a page loader → sign-in with `next`; other failures show an in-page error with Try again, keeping the top nav.
- Priority gains `critical` (the API uses Low / Medium / High / Critical).

## Steps
1. `src/api/dashboard-api.js`, `src/api/mappers.js` (person, priority, status, date key, file tone, monthly series); `user-mapper.js` uses the shared tone.
2. `src/app/session-routes.js` `withSession()`, `src/app/PageError.jsx`, route `dashboard/overview/:projectId`, `ROUTES.dashboardOverview`.
3. `src/features/dashboard/dashboard-loaders.js`, rewrite `dashboard-selectors.js`, delete `dashboard-data.js`; update `DashboardPage`, `StatCard`, `MyTasksCard`, `TeamsCard`, `UpcomingMeetingsCard`, `ProjectOverviewCard`, `ActiveProjectsCard`, `RecentFilesCard`.
4. `src/components/ui/Avatar.jsx` photo + fallback; `src/data/priority.js` `critical`.

## Verification
- `npm run check` passes.
- Signed in as the PM: numbers match `GET /dashboard`; chart switches per project; My Tasks shows only open tasks assigned to the PM; photos load, broken ones fall back to initials; Join opens the meeting link; the empty test account shows empty states without errors; an expired token on the Dashboard returns to sign-in; 375 px no overflow; no console errors.

## AGENTS.md updates
- Page data: route `loader` in `<name>-loaders.js` (wrapped with `withSession` in the router) → selectors map raw API data to card props → page reads `useLoaderData()`.

## Result
Shipped as planned. `lazyAction` in the router was renamed `lazyModuleFunction` since it now loads loaders too. New `CardEmptyText` for empty cards. `prompts/api-shapes.md` records the field layout of every read endpoint (collected as the PM), so later phases need no new samples.

Verified: `npm run check` passes (Dashboard chunk 3.5 kB gzip). Signed in as the PM in the browser: stats 53 / 49 / 90 / 47% match `GET /dashboard` (49 = 30 in progress + 19 in review); the chart shows completed tasks per month and switching to "Alpha AI Platform" loads `/projects/:id/overview` and redraws (0–4 scale, 3 in November); Active Projects, Recent Files, Teams (2) and 4 upcoming meetings show live data; My Tasks shows the PM's 2 open tasks soonest first with status badges; 12 profile photos load; Join links open Teams/Meet/Zoom with `noopener noreferrer`. Mocked: an empty account shows the five empty messages and 0 / 0 / 0 / 0%; a 500 shows the in-page error with the nav kept and no server text; a 401 goes to `/sign-in?next=%2Fdashboard`. 375 px no overflow.

Not done here: file download (needs the Bearer token; Files phase) and the notification dot (Notifications phase). Meeting detail pages are still static.

