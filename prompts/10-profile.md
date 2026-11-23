# 10 — Profile

Status: done

## Goal
The Figma "Profile" section for the signed-in user: Overview, Tasks, Files and Settings.

## What Figma shows
- Header: avatar, name, role, "Joined Apr 2022", plus "Completed Tasks" and "Hours Worked" cards.
- **Overview** — About text and "Recent Activities" with times.
- **Tasks** — "To do" and "Done" lists with progress.
- **Files** — a grid of file cards with download buttons.
- **Settings** — Personal info (full name, email, phone, availability status) and Experience (job title, years of experience, current team / project), with a Save button.

## Decisions
- Route `/profile`, opened from the avatar and name in the top nav (they become a link). Tabs in `?tab=` like project detail: overview, tasks, files, settings.
- The current user is Mohamed Salah from `src/data/users.js`. Profile-only details (about, joined date, hours worked, phone, availability, experience, recent activities) go in `src/features/profile/profile-data.js`.
- Completed tasks, the To do / Done lists and the files are calculated from the shared tasks and files, so they match the rest of the app.
- Settings shows the current values in the form, but every field and Save are disabled ("coming soon"), per your choice.
- Recent activity times are relative to `NOW` ("2h ago") using `Intl.RelativeTimeFormat` in `src/lib/format.js`.
- The file grid reuses the file data; a `FileCard` is added beside `FileList`.

## Steps
1. `src/features/profile/` — `profile-data.js`, `profile-selectors.js`, `ProfilePage.jsx`, `components/` (`ProfileHeader`, `OverviewTab`, `TasksTab`, `FilesTab`, `SettingsTab`, `ActivityList`).
2. `src/lib/format.js` — `formatRelative`. `src/components/ui/FileCard.jsx`.
3. `src/components/layout/UserMenu.jsx` links to `/profile`.
4. Routes, router, `eslint.config.js` (add `profile`).

## Verification
- `npm run check` passes.
- The avatar opens the profile; tabs and reload keep the tab; completed-task count matches the Tasks board filter "Only my tasks"; Settings controls are disabled; 1440 px and 375 px with no overflow; no console errors.

## Result
Shipped as planned. The name and avatar in the top nav link to `/profile`. Completed tasks (1) and the To do / Done lists (5 / 1) come from the shared tasks and match the Tasks board's "Only my tasks". Files are the 5 files from the user's projects. Activity times use `formatRelative` against `NOW` ("2 hr. ago", "yesterday"). New `FileCard` primitive and `Avatar` size `lg`.

Verified: `npm run check` passes; every tab updates `?tab=`; all Settings controls are disabled and show the current values; 375 px with no overflow; no console errors. Bundle: 4.5 kB gzip.
