# API response shapes

Recorded 2026-11-23 from the live API (`/api/v1`) with a Project Manager account. Field names only; every response is `{ success, message, data }`. Errors: `{ success: false, message, errors: { field: [msg] } | null }`.

Two pagination styles:
- **Resource paging** (`/projects`, `/tasks`, `/meetings`, `/files`, `/teams`, `/projects/:id/messages`, `/auth/profile/files`): `data: { data: [...], links, meta: { current_page, last_page, per_page, total } }`.
- **Raw Laravel paging** (`/auth/profile/tasks`): `data: { current_page, data: [...], last_page, per_page, total, ... }` — dates here are ISO with `.000000Z`, nested objects are raw models.
- `/notifications`: `data: [...]`, `meta` at the top level with `unread_count`.

Status and priority casing differs: lists and details use `"In Progress"`, `"Critical"`; dashboard `tasks.items` use `"in_progress"`, `"medium"` plus `status_label`.

## Auth
- `POST /auth/login`, `POST /auth/register` → `{ user, token, token_type }`.
- `GET /auth/me` → `{ user }`. `POST /auth/profile` → user directly.
- user: `id, name, email, job_title, about, years_of_experience, phone, avatar_url, status, available_status, current_project_id, current_project, roles[], permissions[], google_linked, facebook_linked, linkedin_linked, created_at, updated_at`.

## Dashboard — `GET /dashboard`
- `overview.projects { total, active, completed, average_progress }`
- `overview.tasks { total, pending, in_progress, in_review, completed, *_percentage, overdue, assigned_to_me, completion_rate, by_priority { low, medium, high, critical } }`
- `overview.meetings { upcoming_count }`, `overview.teams { total }`
- `project_overview { period, year, from, to, group_by, data: [{ label, month, month_number, year, is_future, projects, created_tasks, completed_tasks }] }` (12 months)
- `active_projects.items [{ id, name, progress, tasks_total, tasks_completed }]` + `pagination { current_page, per_page, total }`
- `tasks.items [{ id, name, priority, status, status_label, due_date, project { id, name }, assignee { id, name, avatar_url } }]` — all workspace tasks, newest first
- `teams.items [{ id, name, description, members_count, projects_count }]`
- `upcoming_meetings.items [{ id, title, date, start_time, end_time, meeting_link, project { id, name }, creator { id, name }, participants [{ id, name, avatar_url }] }]`
- `recent_files.items [{ id, name, mime_type, file_size_formatted, download_url, uploaded_by { id, name }, project { id, name }, created_at }]`
- `recent_activity.items [{ id, category, action, description, user { id, name, avatar_url }, created_at }]`

## Notifications
- `GET /notifications/unread-count` → `{ unread_count }`
- `GET /notifications` → `[{ id (uuid), type, title, message, data { type, title, message, task_id, task_name, project_id, project_name, assigned_by_id, assigned_by_name }, is_read, read_at, created_at }]`

## Projects
- `GET /projects` item: `id, name, description, start_date, deadline, status, priority, progress_percentage, files_count, teams [{ id, name }], created_at`
- `GET /projects/:id/overview`: `id, name, description, status, priority, progress_percentage, due_date_indicator { start_date, deadline, total_days, days_remaining, is_overdue }, tasks_statistics { total, pending, in_progress, in_review, completed, completion_rate, *_percentage }, counts { files, meetings, messages, teams, direct_members }, teams [{ id, name, description, created_by, members_count, active_projects_count, created_at, updated_at }], direct_members [{ id, name, email, avatar_url, job_title, role }], created_by, creator { id, name, email }, created_at, updated_at, chart { period, year, group_by, data [{ month, month_number, year, label, created_tasks, completed_tasks, progress_percentage, is_future }] }`
- `GET /projects/:id/teams` → `[{ id, name, completion_percentage, total_tasks, completed_tasks, members [{ id, name, avatar_url, role_in_team, is_leader, tasks_completed, tasks_total, tasks_ratio, progress_percentage }] }]`

## Tasks
- task (list, detail, kanban): `id, name, description, priority, status, due_date, completed_at, hours_spent, project_id, team_id, assigned_to, created_by, project { id, name }, team, assignee { id, name, email, avatar_url, job_title }, creator { id, name, email }, attachments_count, created_at, updated_at`
- `GET /projects/:id/tasks/kanban` → `{ project { id, name, progress_percentage }, total_tasks, columns: { "Pending" | "In Progress" | "In Review" | "Completed": { name, count, tasks[] } } }`
- `GET /auth/profile/tasks` → raw Laravel paging of raw task models with raw `project` and `team`.

## Teams
- `GET /teams/:id`: `id, name, description, created_by, creator { id, name, email }, members_count, active_projects_count, members [{ id, name, email, job_title, avatar_url, role_in_team, is_leader, joined_at }], created_at, updated_at`
- `GET /team-roles` → `{ roles [{ value, is_leader }], default }`

## Meetings
- meeting (list, detail): `id, title, description, meeting_date, start_time, end_time, meeting_link, status, project_id, created_by, project { id, name }, creator { id, name, email }, participants_count, participants [{ id, name, email, avatar_url, job_title, attended }], summary | null, created_at, updated_at`
- summary: `id, meeting_id, summary, decisions_made[], action_items[], assigned_tasks[], risks[], next_steps[], generated_by_ai, created_at, updated_at`

## Files
- file: `id, name, file_path, file_size, file_size_formatted, mime_type, url (download), project_id, task_id, uploaded_by (name), uploaded_by_id, project { id, name }, task { id, name } | null, uploader { id, name, email }, created_at, updated_at`

## Chat
- message: `id, project_id, message, is_edited, sender { id, name, email, avatar_url, job_title }, parent { id, message, sender_name } | null, attachment, mentions[], is_read_by_me, readers_count, created_at, updated_at`
- `GET /projects/:id/messages/unread-count` → `{ project_id, unread_count }`

## Reports
- `/reports/projects` → `{ summary { total_projects, active_projects, delayed_projects, completed_projects, on_hold_projects, average_completion_rate }, projects [{ id, name, status, priority, progress_percentage, start_date, deadline, is_delayed, teams_count, tasks_count, completed_tasks_count }], chart { …, data [{ label, month, month_number, year, is_future, projects, completed_tasks }] } }`
- `/reports/tasks` → `{ summary { total_tasks, completed_tasks, in_progress_tasks, in_review_tasks, pending_tasks, overdue_tasks, completion_rate, on_time_completion_rate }, by_priority { Low, Medium, High, Critical }, by_status { Pending, "In Progress", "In Review", Completed }, chart { data [{ …, created_tasks, completed_tasks }] } }`
- `/reports/teams` → `{ summary { total_teams, total_members, total_assigned_tasks }, teams [{ team_id, team_name, description, members_count, active_projects_count, total_tasks, completed_tasks, pending_tasks, completion_rate, workload_share_percentage }], filter }`
- `/reports/users` → `{ user { id, name, email, job_title, years_of_experience, roles }, tasks { total_assigned, completed, in_progress, pending, overdue, completion_rate, on_time_rate }, meetings { total_invited, attended, attendance_rate }, files { uploaded_count, total_size_bytes, formatted_size }, productivity { score, performance_level }, chart { data [{ …, created_tasks, completed_tasks }] } }`
