# 08 — Meetings

Status: done

## Goal
The Figma "Meetings" section: a weekly calendar and a "join meeting" page.

## What Figma shows
- **Meetings** — "December 2025" with previous/next arrows, a view picker, an "Add Meeting" button, and a week grid (days across, hours down). Each meeting is a card with its title, time and attendee avatars.
- **Meetings / Join Meeting** — breadcrumb, "Design Review" title, project and attendee avatars, a large video area, tabs, and an "AI Generated Summary" with key points.

## Decisions
- Routes: `/meetings` (calendar) and `/meetings/:meetingId` (join page). Add "Meetings" to the top nav after Chats, as in Figma.
- Meeting records stay in `src/data/meetings.js` (the Dashboard already reads them). Add enough meetings to fill the week of Dec 8–12, 2025, plus agenda and summary key points for the join page.
- The calendar shows Mon–Fri, 9:00–17:00. Previous/next week works (local state); weeks with no meetings show the empty grid. The current week opens by default, measured from `TODAY` in `src/data/calendar.js`. The day matching `TODAY` is highlighted.
- Below `lg`, the calendar becomes a day-by-day list instead of a squeezed grid.
- Clicking a meeting card opens its join page.
- "Add Meeting" is shown but disabled ("coming soon"), per your choice for forms.
- The join page shows a video area with attendee initials (no camera, no stock photo). Mic, camera and screen-share controls are disabled; "Leave" goes back to the calendar. The tabs (Summary, Agenda, Attendees) work and are kept in `?tab=`, like project detail.
- An unknown meeting id shows "Meeting not found".
- The Dashboard's "Upcoming meetings" cards link to the join page.

## Steps
1. `src/data/meetings.js` — more meetings, agenda, key points, `getMeeting`, `getMeetingsBetween`.
2. `src/lib/` date helpers for weeks (start of week, add days), pure and created once.
3. `src/features/meetings/` — `meetings-selectors.js`, `MeetingsPage.jsx`, `MeetingDetailPage.jsx`, `components/` (`WeekCalendar`, `CalendarEvent`, `DayList`, `MeetingStage`, `SummaryPanel`).
4. `src/app/routes.js`, `router.jsx` (lazy + prefetch), `eslint.config.js` (add `meetings`).
5. Dashboard meeting cards link to the join page.

## Verification
- `npm run check` passes.
- Week navigation, today highlight, card → join page, tabs in the URL, Leave, unknown id; 1440 px grid and 375 px list with no overflow; no console errors.

## Result
Shipped as planned. Meetings added to the top nav; `src/data/meetings.js` now has 8 meetings with agenda and key points, and `getUpcomingMeetings` only returns meetings from `TODAY` on. New pure date helpers in `src/lib/dates.js`; new formatters in `src/lib/format.js`. `MemberList` moved to `src/components/ui/` (Projects and Meetings both use it). New `danger` button variant for Leave. Calendar sizes are `@utility` classes (`grid-cols-calendar`, `h-calendar-hour`).

Fixed along the way: `format.js` parsed date-only strings as UTC, which would show dates one day early in time zones behind UTC; they are now parsed as local dates.

Verified: `npm run check` passes. Week of Dec 8–12 shows 6 meetings with Wed 10 highlighted; next/previous/Today work; a card opens `/meetings/m-01`; tabs update `?tab=`; mic/camera/share are disabled; Leave returns to the calendar; Add Meeting is disabled; the Dashboard meeting cards link to the join page; 375 px shows the day list with no overflow; no console errors. Bundle: calendar 2.5 kB, join page 2.4 kB gzip.
