import {
  pageItems,
  pageMeta,
  toDateKey,
  toFileRow,
  toMonthlySeries,
  toPerson,
  toRatio,
} from '@/api/mappers'
import {
  PRIORITY,
  PROJECT_STATUS,
  TASK_STATUS,
  optionsOf,
  priorityOf,
  projectStatusOf,
  taskStatusOf,
} from '@/data/enums'

const DETAIL_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'team', label: 'Team' },
  { value: 'files', label: 'Files' },
]

const STATUS_OPTIONS = optionsOf(PROJECT_STATUS)

export const getProjectFormOptions = () => ({
  status: STATUS_OPTIONS,
  priority: optionsOf(PRIORITY),
})

export const getProjectFilterOptions = () => ({
  status: [{ value: '', label: 'All statuses' }, ...STATUS_OPTIONS],
  priority: optionsOf(PRIORITY, 'All priorities'),
})

export const readProjectFilters = (searchParams) => ({
  search: searchParams.get('search') ?? '',
  status: searchParams.get('status') ?? '',
  priority: searchParams.get('priority') ?? '',
  page: Math.max(Number(searchParams.get('page')) || 1, 1),
})

const toProjectRow = (project) => ({
  id: project.id,
  name: project.name,
  description: project.description ?? '',
  status: projectStatusOf(project.status),
  priority: priorityOf(project.priority),
  statusValue: project.status,
  priorityValue: project.priority,
  startDate: toDateKey(project.start_date),
  deadline: toDateKey(project.deadline),
  filesCount: project.files_count ?? 0,
  teams: project.teams ?? [],
  progress: toRatio(project.progress_percentage),
})

export const getProjectsView = (payload) => ({
  rows: pageItems(payload).map(toProjectRow),
  pagination: pageMeta(payload),
})

export const toTeamOptions = (payload) =>
  pageItems(payload).map((team) => ({ id: team.id, name: team.name }))

export const getProjectDetailTabs = () => DETAIL_TABS

export const resolveProjectDetailTab = (value) =>
  DETAIL_TABS.some((tab) => tab.value === value) ? value : DETAIL_TABS[0].value

const toTaskRow = (task) => ({
  id: task.id,
  title: task.name,
  status: taskStatusOf(task.status),
  priority: priorityOf(task.priority),
  dueDate: toDateKey(task.due_date),
  assignees: task.assignee ? [toPerson(task.assignee)] : [],
})

const flattenKanban = (kanban) =>
  Object.values(kanban?.columns ?? {}).flatMap((column) => column.tasks ?? [])

const toTeamGroup = (team) => ({
  id: team.id,
  name: team.name,
  progress: {
    ratio: toRatio(team.completion_percentage),
    completed: team.completed_tasks,
    total: team.total_tasks,
  },
  members: (team.members ?? []).map((member) => ({
    ...toPerson(member),
    role: member.role_in_team,
    isLeader: member.is_leader,
    tasksRatio: `${member.tasks_completed}/${member.tasks_total}`,
  })),
})

const uniqueById = (people) => [...new Map(people.map((person) => [person.id, person])).values()]

const STATUS_BARS = [
  { key: 'pending', status: TASK_STATUS.todo },
  { key: 'in_progress', status: TASK_STATUS['in-progress'] },
  { key: 'in_review', status: TASK_STATUS['in-review'] },
  { key: 'completed', status: TASK_STATUS.completed },
]

export function getProjectDetail({ overview, teams, kanban, files }, { canManage }) {
  const statistics = overview.tasks_statistics ?? {}
  const teamGroups = (teams ?? []).map(toTeamGroup)
  const directMembers = (overview.direct_members ?? []).map((member) => ({
    ...toPerson(member),
    role: member.role ?? member.job_title ?? 'Member',
  }))

  return {
    id: overview.id,
    name: overview.name,
    description: overview.description ?? '',
    status: projectStatusOf(overview.status),
    priority: priorityOf(overview.priority),
    statusValue: overview.status,
    priorityValue: overview.priority,
    startDate: toDateKey(overview.due_date_indicator?.start_date),
    deadline: toDateKey(overview.due_date_indicator?.deadline),
    isOverdue: Boolean(overview.due_date_indicator?.is_overdue),
    daysRemaining: overview.due_date_indicator?.days_remaining ?? null,
    counts: overview.counts ?? {},
    progress: {
      ratio: toRatio(overview.progress_percentage),
      completed: statistics.completed ?? 0,
      total: statistics.total ?? 0,
    },
    statusBreakdown: STATUS_BARS.map(({ key, status }) => ({
      label: status.label,
      tone: status.tone,
      value: statistics[key] ?? 0,
    })),
    chart: toMonthlySeries(overview.chart?.data ?? [], 'completed_tasks'),
    members: uniqueById([...directMembers, ...teamGroups.flatMap((team) => team.members)]),
    teamIds: (overview.teams ?? []).map((team) => team.id),
    teams: teamGroups,
    tasks: flattenKanban(kanban)
      .map(toTaskRow)
      .toSorted((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')),
    files: pageItems(files).map((file) => toFileRow(file, { canDelete: canManage })),
  }
}
