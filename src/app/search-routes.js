import { loadCurrentUser } from '@/api/auth-service'
import { listFiles } from '@/api/files-api'
import { pageItems, pageMeta, toDateKey, toPerson, toRatio } from '@/api/mappers'
import { listMeetings } from '@/api/meetings-api'
import { listProjects } from '@/api/projects-api'
import { listTasks } from '@/api/tasks-api'
import { listTeams } from '@/api/teams-api'
import { listUsers } from '@/api/users-api'
import { ROUTES } from '@/app/routes'
import { priorityOf, projectStatusOf, taskStatusOf } from '@/data/enums'
import { formatPercent, formatShortDate, pluralize } from '@/lib/format'

const MIN_QUERY_LENGTH = 2
const MAX_QUERY_LENGTH = 100
const PER_GROUP = 5

const optional = (promise) => promise.catch(() => null)
const clock = (value) => String(value ?? '').slice(0, 5)

const priorityDetail = (value) => {
  const priority = priorityOf(value)
  return { text: priority.label, tone: priority.tone }
}

const GROUPS = [
  {
    id: 'projects',
    label: 'Projects',
    load: (search) => listProjects({ search, perPage: PER_GROUP }),
    toItem: (project) => {
      const status = projectStatusOf(project.status)
      return {
        id: `project-${project.id}`,
        title: project.name,
        badge: { label: status.label, tone: status.tone },
        subtitle: project.description ?? '',
        details: [
          priorityDetail(project.priority),
          { text: `${formatPercent(toRatio(project.progress_percentage))} completed` },
        ],
        to: ROUTES.project(project.id),
      }
    },
  },
  {
    id: 'users',
    label: 'Users',
    adminOnly: true,
    load: (search) => listUsers({ search, perPage: PER_GROUP }),
    toItem: (user) => ({
      id: `user-${user.id}`,
      title: user.name,
      person: toPerson(user),
      badge: { label: user.roles?.[0] ?? 'Team Member', tone: 'success' },
      subtitle: user.job_title || user.email || '',
      details: [],
      to: `${ROUTES.admin}?${new URLSearchParams({ tab: 'users', search: user.name })}`,
    }),
  },
  {
    id: 'tasks',
    label: 'Tasks',
    load: (search) => listTasks({ search, perPage: PER_GROUP }),
    toItem: (task) => {
      const status = taskStatusOf(task.status)
      const due = toDateKey(task.due_date)
      return {
        id: `task-${task.id}`,
        title: task.name,
        badge: { label: status.label, tone: status.tone },
        subtitle: task.project?.name ?? '',
        details: [
          priorityDetail(task.priority),
          ...(due ? [{ text: `Due ${formatShortDate(due)}` }] : []),
        ],
        to: task.project?.id ? ROUTES.projectBoard(task.project.id) : ROUTES.tasks,
      }
    },
  },
  {
    id: 'meetings',
    label: 'Meetings',
    load: (search) => listMeetings({ search, perPage: PER_GROUP }),
    toItem: (meeting) => {
      const date = toDateKey(meeting.meeting_date)
      return {
        id: `meeting-${meeting.id}`,
        title: meeting.title,
        badge: date ? { label: formatShortDate(date), tone: 'warning' } : null,
        subtitle: meeting.project?.name ?? '',
        details: meeting.start_time
          ? [{ text: `${clock(meeting.start_time)} – ${clock(meeting.end_time)}` }]
          : [],
        to: ROUTES.meeting(meeting.id),
      }
    },
  },
  {
    id: 'teams',
    label: 'Teams',
    load: (search) => listTeams({ search, perPage: PER_GROUP }),
    toItem: (team) => ({
      id: `team-${team.id}`,
      title: team.name,
      badge: null,
      subtitle: team.description ?? '',
      details: [
        { text: pluralize(team.members_count ?? 0, 'member') },
        ...(team.projects_count != null
          ? [{ text: pluralize(team.projects_count, 'project') }]
          : []),
      ],
      to: ROUTES.team(team.id),
    }),
  },
  {
    id: 'files',
    label: 'Files',
    load: (search) => listFiles({ search, perPage: PER_GROUP }),
    toItem: (file) => ({
      id: `file-${file.id}`,
      title: file.name,
      badge: null,
      subtitle: file.project?.name ?? '',
      details: file.file_size_formatted ? [{ text: file.file_size_formatted }] : [],
      to: file.project?.id ? `${ROUTES.project(file.project.id)}?tab=files` : ROUTES.profile,
    }),
  },
]

export async function searchLoader({ request }) {
  const query = (new URL(request.url).searchParams.get('q') ?? '').trim().slice(0, MAX_QUERY_LENGTH)
  if (query.length < MIN_QUERY_LENGTH) return { query, total: 0, groups: [] }

  const user = await loadCurrentUser()
  const groups = GROUPS.filter((group) => !group.adminOnly || user.isAdmin)
  const results = await Promise.all(groups.map((group) => optional(group.load(query))))

  const found = groups
    .map((group, index) => {
      const items = pageItems(results[index]).slice(0, PER_GROUP).map(group.toItem)
      return {
        id: group.id,
        label: group.label,
        count: Math.max(pageMeta(results[index]).total, items.length),
        items,
      }
    })
    .filter((group) => group.items.length > 0)

  return { query, total: found.reduce((sum, group) => sum + group.count, 0), groups: found }
}
