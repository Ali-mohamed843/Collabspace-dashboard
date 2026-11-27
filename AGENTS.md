# Collabspace

Web app for remote teams: dashboard, projects, tasks and chats in one place. Built from the "Collabspace, Team C" Figma file. Frontend for the CollabSpace API (Laravel + Sanctum Bearer tokens). Every screen reads and writes live API data; there is no static sample data any more.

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
src/components/layout/  TopNav, NavTabs, UserMenu, NotificationsMenu, NavigationProgress
src/data/           enums.js only: PRIORITY, TASK_STATUS, PROJECT_STATUS, MEETING_STATUS with their API values
src/api/            the only network code: client, session, endpoints (*-api.js), flows (*-service.js), mappers, error copy
src/lib/            pure helpers (format.js, classes.js, collections.js)
src/features/<name>/  <Name>Page.jsx, <name>-loaders.js, <name>-actions.js, <name>-selectors.js, components/
scripts/            node scripts runnable outside the app
prompts/            numbered feature plans
```

## Who owns what
- Route paths and nav items: `src/app/routes.js`. Never hard-code a path in a component.
- Route table and lazy loading: `src/app/router.jsx`.
- Design tokens: `src/styles/index.css` `@theme`.
- Enums: `src/data/enums.js`. Each value carries `label`, `tone` and `apiValue` (the exact string the API expects); `priorityOf`, `taskStatusOf`, `projectStatusOf`, `meetingStatusOf` map any API casing to one entry; `optionsOf` builds select options. Project statuses the server accepts: Pending, In Progress, On Hold, Completed (the docs' "Planning" is rejected).
- "Today" and "now": `todayKey()` and `nowIso()` in `src/lib/dates.js`. Don't call `new Date()` elsewhere.
- Entry point: `/` redirects to `/dashboard` when there is a session, else `/sign-in` (`rootLoader` in `src/app/session-routes.js`). Use `ROUTES.*`, never literal paths.
- Session and guards: `src/app/session-routes.js`. `requireUser` is the loader of the app layout (route id `ROUTE_IDS.app`); read the user with `useRouteLoaderData(ROUTE_IDS.app)`. Auth pages redirect signed-in users. Sign out is a `<Form method="post" action={ROUTES.signOut}>`. Redirect targets from the URL go through `safeNextPath` (`src/app/routes.js`) — never navigate to a raw `next` value.
- Token: `src/api/session.js` only. Remember me → `localStorage`, otherwise `sessionStorage`, with an in-memory fallback; every storage access is wrapped in try/catch. A `storage` listener drops the in-memory token and cached user when another tab signs out or switches the `localStorage` token (a per-tab `sessionStorage` session is left alone). Never put tokens, passwords or emails in URLs, logs or React state that outlives the form.
- API calls: `src/api/client.js` `request()` (timeout, `Accept`/Bearer headers, unwraps `{ success, data, errors }`, throws `ApiError { status, fieldErrors }`, clears the session on 401). Endpoints are one function each in `src/api/<area>-api.js`, named after the Postman collection. Map API records to UI shapes in a mapper (`user-mapper.js`) so components never see snake_case.
- Errors shown to users come from `describeError` (`src/api/error-messages.js`) with per-form overrides; server 422 field messages show under their field. Never render a raw server `message`.
- Forms that call the API: auth forms validate with `useAuthForm` and submit JSON (`useAuthSubmit`). Every other form is a `fetcher.Form` posting `FormData` with an `intent` field; `useSubmitFetcher` (components/ui) gives `pending`, `formError`, `fieldErrors` and an `onSuccess` callback (close a dialog, reset a form). Actions live in `src/features/<name>/<name>-actions.js` as an intent map returning `runAction(...)` results (`{ ok, formError, fieldErrors }`, `src/api/action-results.js`), attached in `router.jsx` with `withSession(lazyModuleFunction(...))`. Only `*-actions.js`, `*-loaders.js`, `*-selectors.js` and `src/app/` may import `@/api/*` (ESLint).
- Dialog forms: `Dialog` (native `<dialog>`), `FormFooter`, `SelectField`, `CheckboxGroup`, `Textarea` with `error`; deletes go through `ConfirmAction`. Roles: `useCurrentUser()` (`src/app/use-current-user.js`) gives `canManage` (Administrator or Project Manager) and `isAdmin` (only admins may delete projects). The server is the real guard; these only hide buttons that would fail.
- Files: download and delete run through app routes (`/files/:id/download`, `/files/:id`, `src/app/file-routes.js`) because the download URL needs the Bearer token; `FileActions` renders both. Uploads are multipart (`uploadFile`, 20 MB checked first).
- Auth screens: `/sign-in`, `/sign-up`, `/forgot-password` (one page; the step comes from the action result: email → code → new password; resend waits 60 s; success → `/sign-in?reset=1`). Validation rules: `src/features/auth/auth-validation.js`.
- Dev requests go through the Vite proxy (`/api` → `VITE_API_URL` from `.env`); builds call `VITE_API_URL` directly, so the backend must allow the site origin in CORS. Copy `.env.example` to `.env` before running.
- Builds get a Content-Security-Policy `<meta>` (`contentSecurityPolicy()` in `vite.config.js`). Adding a new external origin (images, API, fonts) means adding it there.
- Forms use `TextField` (label, icon, error with `aria-describedby`) and `Checkbox` from `src/components/ui`.
- Projects: list filters (`search`, `status`, `priority`, `page`) live in the URL and go to `GET /projects`; detail loads overview, teams, kanban and files in parallel.
- Tasks: the board is per project (`/tasks?project=`, first project by default) from the kanban endpoint. Cards move by native drag-and-drop or the status select; cards are sorted (priority, then due date) once in the loader, so filtering on each keystroke is one O(n) pass; with `?project=` the loader fetches the board in parallel with the project list and discards it if the project is unknown; moves use fetchers keyed `move-task-<id>` and show optimistically (`use-task-moves.js`).
- Meetings: week in the URL (`?week=`, a Monday) and optional `?project=`; the calendar is 7 days, 8:00 to 20:00; below `lg` a day list. `GET /meetings?per_page=100` is filtered to the week in the browser (no date filter in the API). Participants come from the project's teams via `/meetings/participants/:projectId`. AI summary action items arrive as strings or `{ title, suggested_assignee, priority }`; edits must send objects (`mergeActionItems`).
- Chats: one room per project (`/chats/:projectId?`). Opening a room marks it read; the thread polls every 15 s while visible and refreshes when the tab becomes visible again (`use-chat-polling.js`). The API has no bulk unread endpoint, so per-project unread counts are cached in `chats-loaders.js` for 60 s per signed-in user; a poll only refetches stale counts instead of one request per project. Send, reply (`parent_id`), edit/delete own messages, attach a file (uploaded to the project first).
- Profile: tabs are Overview, Tasks and Files. Overview is one flat column (About, This Year, Recent Activities); the Tasks tab has To do / Done columns with a Name/Tasks header (Done rows get a full green line and a check; the API has no per-task progress for open tasks). Settings moved to `/profile/edit` (`EditProfilePage`), opened from "Edit profile" in the account menu: avatar with a pencil to change the photo, Personal Info card (name, read-only email, phone, read-only availability when the API sends a `status`, About, current/new/confirm password) and Experience card (job title, years, read-only current projects taken from open tasks), with one Save. The `save` intent validates everything, updates the profile, then changes the password only if a password field was filled.
- Reports: `/reports/tasks|projects|teams|users`; per-project progress and member productivity load through fetchers (`/reports/progress/:id`, `/reports/members/:id`).
- Notifications: `NotificationsMenu` loads `/notifications` (a loader-only app route) on mount, every 60 s while visible, and on returning to the tab if the last load is older than 60 s; it marks read, marks all read and dismisses.
- Teams: `/teams` (search and paging in the URL) and `/teams/:id` (members with role select, add members with a role, remove). Add-members candidates come from `/users` plus other teams' members, minus current members. Roles come from `/team-roles`.
- Admin: `/admin?tab=users|ai|audit`. Users: search, role and status filters, paging; create (temporary password), edit role/status/job, delete (not yourself). AI settings: one field per setting, typed by the API's `type` (`boolean` becomes On/Off) and sent back typed. Audit log: paged, newest first; the `payload` field is never shown.
- Top-bar search: `GlobalSearch` (components/layout) is an ARIA combobox; 250 ms after typing (2+ characters) it loads `/search?q=` (`src/app/search-routes.js`), which queries projects, tasks, meetings, teams, files and, for managers, people in parallel (5 each). Results open the project, the task's project board, the meeting, the team, the project's Files tab, or Admin users filtered by name. On phones it is a search icon that opens the box. The panel (480 px) shows "Found N results", count chips (All + one per group, totals from each list's `meta.total`) that filter the list and keyboard navigation, and sections in the order Projects, Users (managers only), Tasks, Meetings, Teams, Files. Each row (`SearchResultItem`) has an avatar or tinted icon, a title with a status/role/date badge, a subtitle and coloured details (priority, % done, due date, time, counts).
- Page search: `LiveSearchInput` (components/ui) searches as you type (300 ms) and drops a pending search if the page changed meanwhile. Server-side (`search` URL param, history replaced, not pushed): Projects, Teams, Admin users, Audit log. In-page (`filterByText`, `src/lib/text-search.js`): Meetings (all weeks, shown as a dated list instead of the calendar), project Tasks/Files tabs, Profile tasks/files, Reports projects health. Tasks and Chats keep their own live filters. The API's `search` param also works on `/tasks` and `/meetings` (undocumented); notifications ignore it.
- Nav items with `managersOnly` show only when `useCurrentUser().canManage`; `adminOnly` items only when `isAdmin`.
- Ask AI: `POST /ai/ask` (60 s timeout); the conversation is page state only. Answers render through `RichText`, which turns `**bold**` and bullets into elements, never HTML.
- Shared UI: `MemberList`, `MessageBubble` (`children` and `actions` slots, reply quote, edited tag), `FileCard`/`FileList` (with `FileActions`), `Pagination`, `Dialog`, `ConfirmAction`.
- Detail-page tabs live in the URL (`?tab=`), validated by the feature's selector (`resolveProjectDetailTab`).
- Page data from the API: a route `loader` in `src/features/<name>/<name>-loaders.js`, attached in `router.jsx` with `withSession(lazyModuleFunction(...))` (401 → sign-in with `next`) and `ErrorBoundary: PageError` (error inside the layout, nav kept). The loader calls `src/api/<area>-api.js`, then the feature's selectors map raw responses to card props; the page reads `useLoaderData()`. Small extra data inside a page (e.g. the Dashboard chart per project) uses `useFetcher` against a loader-only route.
- Shared API mapping helpers: `src/api/mappers.js` (`toPerson`, `toDateKey`, `toDateTime`, `toFileTone`, `toFileRow`, `toMonthlySeries`, `toRatio`, `pageItems`, `pageMeta`, `formValues`, `isSafeExternalUrl`). Response field reference: `prompts/api-shapes.md`.
- External links (meeting links) open only when `https:`, with `rel="noopener noreferrer"`.
- Detail and tab pages use `shouldRevalidate: revalidateOnPathOrSubmit` so switching `?tab=` doesn't refetch.
- Inside a feature, only `<name>-selectors.js` imports `@/data/*` (ESLint). Selectors derive numbers from API data instead of hard-coding them.
- Date and number formatting: `src/lib/format.js`. Intl formatters are created once at module level.
- Grouping and counting: `src/lib/collections.js` (`groupBy` accepts one key or an array of keys).

## Figma match (prompts/16-figma-match.md)
- Navbar: 80 px tall, white with `shadow-card`; tabs are a 48 px grey pill with 40 px tabs; the tabs share the first row only from `xl`, below that they take their own row. Page side padding is 64 px from `xl` (`xl:px-16` in TopNav and AppLayout).
- Task boards (Tasks page and the project Tasks tab) use white columns with a `TINT_TONES` header and a dashed "Add Task +" button; cards are `bg-gray-50` with assignees left and attachments + due date right. The project tab board is read-only and its Add Task links to the Tasks page board (features cannot share the interactive board without moving it to components/).
- Create/edit dialogs (Project, Task) use `FloatingField`/`FloatingSelect`, `GuestPicker` and `FileDropzone`, with a full-width rounded submit button. "Add Guests" on a task picks the single assignee (the API has one assignee); on a project the picker chooses teams and is labelled "Add Teams". Files chosen in a create dialog are uploaded after the record is created. Task "End Date" is `due_date`; there is no task start date in the API.
- Charts animate on mount: `LineChart` draws its line (`pathLength=1` + `animate-chart-draw`) and fades its area, `BarChart` bars grow from the axis with an 80 ms stagger (`transform-fill-box origin-bottom animate-chart-grow-y`), `Gauge` fills (`animate-gauge-fill`) and `ProgressBar` grows (`animate-chart-grow-x`). Keyframes live in `@theme` in index.css and are switched off under `prefers-reduced-motion`. Every chart colour lookup has a brand fallback so an unknown tone never renders black. `buildSmoothPath` clamps control points between neighbouring points so curves never dip below zero.
- Dashboard and Reports have no visible page title (sr-only `h1`), as in the frames. Dashboard stat cards show a coloured progress line with `count/total`. `/dashboard/files` is the Figma "Dashboard › Files" page (search and project filter in the URL; upload needs a chosen project and posts to the project route's `upload-file` intent); the Dashboard nav tab stays active on it (`end: false`).
- Chats: list and conversation are separate cards; rooms show "Public Channel" (one room per project); message bubbles are white on the canvas; the composer has the paperclip inside the field and a separate send button.
- New Meeting: Meeting Subject, Project (required by the API), Select Date / Time / Duration (the action turns start + duration into `end_time`), Add Guests (`GuestPicker` over the project's participants), Add Note (description), optional meeting link.
- Profile: Overview is one flat column (About, This Year, Recent Activities); the Tasks tab has To do / Done columns with a Name/Tasks header (Done rows get a full green line and a check; the API has no per-task progress for open tasks); Settings sections sit in their own cards with a full-width "Save" button.
- Ask AI has no card around the conversation; the composer is a white card with "Message to ChatBot…" and a "Submit" pill.
- Tasks page toolbar: grey search pill, round funnel button (badge = number of active filters) and "Create Task +". The funnel opens `TaskFilterDrawer`, built on the shared `Drawer` (components/ui, a right-side native `<dialog>` over a blurred backdrop). It edits a draft and changes the board only on "Apply filters"; Reset clears every filter except the project. Filters: Project (navigates), Status, Priority, Assignee (Anyone / me / Unassigned / a person), Due date (exact day), Overdue. All filtering is in memory in `getTaskBoard` (api/task-mapper.js).
- Form validation: dialogs use `noValidate` and no `required`/`pattern`/`minLength` (no browser popups). Each action validates first with `validateForm(form, rules)` from `src/lib/validation.js` (rules keyed by intent: `required`, `maxLength`, `minLength`, `email`, `httpsUrl`, `notBefore`); it returns `{ ok: false, validationOnly: true, fieldErrors }`, and each field shows its message in red under a red border via its `error` prop. The router skips data reloads after a `validationOnly` result (`keepDataAfterInvalidForm` in router.jsx). API field errors still arrive the same way.
- Project Overview follows the frame: Description, Project overview chart, Product Details (start, deadline, status, priority, total tasks; the API has no project type) on the left; Project Progress and Team Members on the right.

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
- Avatars show `avatarUrl` when the API gives one (lazy, no-referrer) and fall back to initials on a tone color when it is missing or fails to load.

## Reporting
Done / Verified (✅/❌ with evidence, never ✅ without running it) / You need to / Notes.

## Things not to do
- Don't weaken a lint rule or the comment check to make a change pass.
- Don't edit `dist/` or `node_modules/`.
- Don't invent API calls: use only endpoints in the Postman collection, and ask the user for a real response before building on an endpoint whose response shape is unknown.
- Don't use `dangerouslySetInnerHTML` or put secrets in `VITE_*` variables (they ship to the browser).

## Deploy
- Live at https://collabspace-team.vercel.app (Vercel project `collabspace-team`, account `ali-mohamed843`). It is a static deploy of `dist/`: `npm run build`, then from `dist/`: `npx vercel link --yes --project collabspace-team` and `npx vercel deploy --prod --yes`. `VITE_*` values are baked in at build time from `.env`.
- `public/vercel.json` rewrites every path to `index.html` so deep links work; Vite copies it into `dist/`.
- `vercel link` writes `dist/.env.local` (a Vercel token); it is not uploaded, but delete it after deploying.

## Deliberate oddities
- `vite.config.js` `codeSplitting.groups`: `react-vendor` (react, react-dom, react-router, scheduler — change rarely, so they stay cached across deploys), `icons` (all lucide icons, 3.8 kB gzip) and `app-data` (`src/data` + `src/lib` + `src/api`). Without the last two, the bundler made many sub-1 kB chunks, each an extra request.
- `vite.config.js` `preloadFont()` injects `<link rel="preload">` for the hashed latin Inter file at build time, so the font downloads with the HTML instead of after the CSS. It only runs in builds.
- `src/main.jsx` prefetches every page chunk and every feature loader/action chunk (`ROUTE_MODULES` in `router.jsx`) after `load` when the browser is idle (`src/lib/idle.js`), and skips it when Data Saver is on.
- `src/lib/collections.js` exists instead of using `Map.groupBy`, which needs Chrome 117 / Safari 17.4; the build target is ES2022.
- Roles (`useCurrentUser()`): Administrator = `isAdmin`; Administrator or Project Manager = `canManage`; everyone else is a member. Admin (nav tab, `/admin` loader guard and the Users section of the top search) is Administrator-only: Project Managers can read those endpoints, but the page is workspace administration and they can change nothing there. Managers create/edit projects, tasks, meetings and teams, manage team members, generate meeting summaries and mark attendance; only Administrators delete projects and teams. Files can be deleted by managers or by whoever uploaded them. Chat messages can be edited/deleted only by their author. Members can view everything they belong to, upload files and move tasks between columns.
- The Figma "Submit a detailed report" form was replaced by Team performance: the API has no report-request endpoint.
- `Gauge` draws its value with `pathLength="1"` and `strokeDasharray`, so no arc-length maths is needed.
- The chat thread uses a `flex-col-reverse` scroller so it stays pinned to the newest message without any scroll code.
- Layout sizes that Tailwind has no token for are `@utility` classes in `index.css` (`h-chat`, `grid-cols-chat`, `scrollbar-none`), never arbitrary values.
- The Tasks board uses native HTML5 drag-and-drop (no dependency) plus a status select for keyboard and touch users. Below `lg` it scrolls sideways with scroll-snap.
- The project detail bar chart shows tasks by status from `tasks_statistics`; the monthly line chart is the API's completed tasks per month.
- `ProgressBar` animates `transform: scaleX` instead of `width` so updates don't trigger layout.
- `HydrateFallback` on the root route is the spinner shown while the first lazy route loads.
- `scripts/check-no-comments.mjs` uses `espree` (bundled with ESLint) so JSX is parsed correctly and strings with `//` aren't flagged.
- On this machine Node 26 sometimes crashes with OOM / "insufficient system resources", and npm fails with ENOSPC, when C: is full (the page file and npm cache live there). Free space on C: and rerun; it isn't a code error. `node node_modules/<tool>/...` runs a tool without npm's cache writes.
- `src/lib/format.js` parses date-only strings (`YYYY-MM-DD`) as local dates; `new Date('YYYY-MM-DD')` would be UTC and show the previous day west of UTC.
- Google sign-in: the button posts to `/auth/google` (action). By default it asks the backend for `GET /auth/social/google/redirect`, checks the `authorization_url` really is `https://accounts.google.com`, remembers the attempt in sessionStorage (10 minutes, this tab only) and sends the browser there. The backend must send the user back to `<site>/auth/google/callback` with `?token=<Sanctum token>` (preferred), `?code=` (posted to `/auth/social/google/callback` as `{ code }`) or a Google `access_token`; the callback loader strips these from the URL first and accepts them only when this tab started an attempt, which blocks login-CSRF links. If `VITE_GOOGLE_CLIENT_ID` is set, the app skips the backend redirect and uses Google's token flow directly with a random `state`.
- `ResendCodeButton` uses `Date.now()` for real elapsed time.
- Some request bodies send both the documented and the example field name (`participants` + `attendee_ids`, `transcript` + `notes`, `query` + `prompt`) because the collection's docs and examples disagree.
- Requests time out after 15 s, uploads after 120 s, AI requests after 60 s.
