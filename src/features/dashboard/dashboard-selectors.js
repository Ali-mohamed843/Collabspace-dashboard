import {
  isSafeExternalUrl,
  pageItems,
  toDateKey,
  toDateTime,
  toFileRow,
  toMonthlySeries,
  toPerson,
  toRatio,
} from '@/api/mappers'
import { TASK_STATUS, priorityOf, taskStatusOf } from '@/data/enums'
import { formatPercent, pluralize } from '@/lib/format'

const ALL_PROJECTS = 'all'
const MY_TASKS_LIMIT = 4
const NO_DUE_DATE = '9999-12-31'

const progressOf = (count, total) => ({
  share: total ? count / total : 0,
  fraction: `${count}/${total}`,
})

const shareOfTotal = (count, total) =>
  `${formatPercent(total ? count / total : 0)} of ${pluralize(total, 'task')}`

function getStatCards({ tasks }) {
  const inProgress = tasks.in_progress + tasks.in_review

  return [
    {
      id: 'pending',
      label: 'Pending Tasks',
      value: tasks.pending,
      tone: 'warning',
      caption: shareOfTotal(tasks.pending, tasks.total),
      ...progressOf(tasks.pending, tasks.total),
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: inProgress,
      tone: 'brand',
      caption: shareOfTotal(inProgress, tasks.total),
      ...progressOf(inProgress, tasks.total),
    },
    {
      id: 'completed',
      label: 'Completed',
      value: tasks.completed,
      tone: 'success',
      caption: shareOfTotal(tasks.completed, tasks.total),
      ...progressOf(tasks.completed, tasks.total),
    },
    {
      id: 'rate',
      label: 'Completion Rate',
      ratio: toRatio(tasks.completion_rate),
      tone: 'brand',
      caption: `${tasks.completed} of ${pluralize(tasks.total, 'task')} done`,
    },
  ]
}

const getOverview = (dashboard) => ({
  allValue: ALL_PROJECTS,
  allSeries: toMonthlySeries(dashboard.project_overview?.data ?? [], 'completed_tasks'),
  options: [
    { value: ALL_PROJECTS, label: 'All Projects' },
    ...dashboard.active_projects.items.map((project) => ({
      value: String(project.id),
      label: project.name,
    })),
  ],
})

export const getProjectOverviewSeries = (projectOverview) =>
  toMonthlySeries(projectOverview?.chart?.data ?? [], 'completed_tasks')

const toActiveProject = (project) => ({
  id: project.id,
  name: project.name,
  progress: {
    ratio: toRatio(project.progress),
    completed: project.tasks_completed ?? 0,
    total: project.tasks_total ?? 0,
  },
})

const toMyTask = (task) => ({
  id: task.id,
  title: task.name,
  projectName: task.project?.name ?? 'No project',
  dueDate: toDateKey(task.due_date),
  priority: priorityOf(task.priority),
  status: taskStatusOf(task.status),
})

const getMyOpenTasks = (page) =>
  (page?.data ?? [])
    .map(toMyTask)
    .filter((task) => task.status !== TASK_STATUS.completed)
    .toSorted((a, b) => (a.dueDate ?? NO_DUE_DATE).localeCompare(b.dueDate ?? NO_DUE_DATE))
    .slice(0, MY_TASKS_LIMIT)

const toTeamRow = (team) => ({
  id: team.id,
  name: team.name,
  membersCount: team.members_count,
  projectsCount: team.projects_count,
})

const toMeetingRow = (meeting) => ({
  id: meeting.id,
  title: meeting.title,
  startsAt: toDateTime(meeting.date, meeting.start_time),
  endsAt: toDateTime(meeting.date, meeting.end_time),
  attendees: (meeting.participants ?? []).map(toPerson),
  joinUrl: isSafeExternalUrl(meeting.meeting_link) ? meeting.meeting_link : null,
})

export const getDashboardView = (dashboard, myTasks) => ({
  stats: getStatCards(dashboard.overview),
  overview: getOverview(dashboard),
  activeProjects: dashboard.active_projects.items.map(toActiveProject),
  recentFiles: dashboard.recent_files.items.map(toFileRow),
  myTasks: getMyOpenTasks(myTasks),
  teams: dashboard.teams.items.map(toTeamRow),
  meetings: dashboard.upcoming_meetings.items.map(toMeetingRow),
})

const RECENT_FILES = 3

export const readFileFilters = (searchParams) => ({
  search: searchParams.get('search') ?? '',
  projectId: searchParams.get('project') ?? '',
})

export function getFilesView({ files, projects, filters, user }) {
  const rows = pageItems(files).map((file) =>
    toFileRow(file, { canDelete: user.canManage || file.uploaded_by_id === user.id }),
  )
  return {
    filters,
    recent: rows.slice(0, RECENT_FILES),
    files: rows,
    projects: [
      { value: '', label: 'All Projects' },
      ...pageItems(projects).map((project) => ({
        value: String(project.id),
        label: project.name,
      })),
    ],
  }
}
