# 14 — Every screen on the API

Status: done

## Goal
Make every tab dynamic using the whole Postman collection except the admin endpoints: Projects, Tasks, Meetings (with AI summaries), Chats, Files, Profile, Reports, Notifications and Ask AI. User choices: test writes on the live server (allowed mid-way), skip the admin area.

## Decisions
- One pattern everywhere: route loaders read (`<name>-loaders.js`), intent-based route actions write (`<name>-actions.js`), selectors map API data, `fetcher.Form` + `useSubmitFetcher` for every form, `ConfirmAction` for deletes.
- Buttons follow roles: `canManage` (Admin/PM) for create/edit, `isAdmin` for project delete (the server refuses PMs).
- No new dependencies: native `<dialog>`, native drag-and-drop, hand-written rich text for AI answers.
- Static sample data (`src/data/*.js` records and `*-data.js` files) deleted; `src/data/enums.js` holds API-valued enums.

## Result
Shipped. API differences found while testing and handled: project status "Planning" is rejected (Pending / In Progress / On Hold / Completed are used); AI summary action items are objects and must be sent back as objects; nested validation keys (`action_items.0.title`) now map to their field; the AI endpoint needs more than 15 s; PMs can't delete projects.

Verified live as the PM on a temporary "[Test] Claude QA" project: project create (with validation), edit, team add/remove; task create, move (select, optimistic), edit, delete; file upload, authenticated download (intercepted, contents matched), delete; meeting schedule, calendar, detail, AI summary generate, create tasks from summary, summary edit, reschedule, delete; chat send, reply, edit, attachment, delete; profile save (unchanged values) and wrong-current-password rejection; reports, member productivity, notifications list, Ask AI answer with follow-ups. Mocked so nobody else's data changed: attendance save, drag-and-drop status. `npm run check` passes, the security scan has no real leads, every page fits 375 px, a clean tour of all pages shows no console errors.

Left over: the emptied test project (id 32) was renamed to "test" and kept, at the user's request. Not built: admin endpoints, team management, Google sign-in.
