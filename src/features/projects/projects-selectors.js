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
import { groupBy } from '@/lib/collections'
import { todayKey } from '@/lib/dates'

const YEARS_EACH_SIDE = 5

const chartYearOf = (overview) => String(overview.chart?.year ?? todayKey().slice(0, 4))

const yearsAround = (year) =>
  Array.from({ length: YEARS_EACH_SIDE * 2 + 1 }, (_, index) =>
    String(year - YEARS_EACH_SIDE + index),
  )

export const getProjectChart = (overview, year) => ({
  year,
  matched: chartYearOf(overview) === year,
  series: toMonthlySeries(overview.chart?.data ?? [], 'completed_tasks'),
})

const DETAIL_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'team', label: 'Teams' },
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
  teams: (project.teams ?? []).map(toPerson),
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
  description: task.description ?? '',
  attachments: task.attachments_count ?? 0,
  assignees: task.assignee ? [toPerson(task.assignee)] : [],
})

const toTaskColumns = (tasks) => {
  const byStatus = groupBy(tasks, (task) => task.status.apiValue)
  return Object.values(TASK_STATUS).map((meta) => ({
    id: meta.apiValue,
    label: meta.label,
    tone: meta.tone,
    tasks: byStatus.get(meta.apiValue) ?? [],
  }))
}

const flattenKanban = (kanban) =>
  Object.values(kanban?.columns ?? {}).flatMap((column) => column.tasks ?? [])

const TEAM_TONES = ['purple', 'pink', 'brand', 'neutral', 'success', 'warning']

const toTeamGroup = (team, index) => ({
  id: team.id,
  name: team.name,
  tone: TEAM_TONES[index % TEAM_TONES.length],
  progress: {
    ratio: toRatio(team.completion_percentage),
    completed: team.completed_tasks,
    total: team.total_tasks,
  },
  members: (team.members ?? []).map((member) => ({
    ...toPerson(member),
    role: member.role_in_team,
    isLeader: member.is_leader,
    tasksRatio: `${member.tasks_completed ?? 0}/${member.tasks_total ?? 0}`,
    progress: toRatio(member.progress_percentage),
  })),
})

const elapsedRatio = (indicator) => {
  const total = Number(indicator?.total_days)
  const remaining = Number(indicator?.days_remaining)
  if (!Number.isFinite(total) || total <= 0 || !Number.isFinite(remaining)) return 0
  return Math.min(Math.max((total - remaining) / total, 0), 1)
}

const uniqueById = (people) => [...new Map(people.map((person) => [person.id, person])).values()]

const STATUS_BARS = [
  { key: 'pending', label: 'Pending', tone: 'neutral' },
  { key: 'in_progress', label: 'In progress', tone: 'brand' },
  { key: 'in_review', label: 'In review', tone: 'warning' },
  { key: 'completed', label: 'Completed', tone: 'success' },
]

export function getProjectDetail({ overview, teams, kanban, files }, user) {
  const statistics = overview.tasks_statistics ?? {}
  const teamGroups = (teams ?? []).map(toTeamGroup)
  const directMembers = (overview.direct_members ?? []).map((member) => ({
    ...toPerson(member),
    role: member.role ?? member.job_title ?? 'Member',
  }))
  const tasks = flattenKanban(kanban)
    .map(toTaskRow)
    .toSorted((a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999'))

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
    timeElapsed: elapsedRatio(overview.due_date_indicator),
    counts: overview.counts ?? {},
    progress: {
      ratio: toRatio(overview.progress_percentage),
      completed: statistics.completed ?? 0,
      total: statistics.total ?? 0,
    },
    statusBreakdown: STATUS_BARS.map(({ key, label, tone }) => ({
      label,
      tone,
      value: statistics[key] ?? 0,
    })),
    chart: toMonthlySeries(overview.chart?.data ?? [], 'completed_tasks'),
    chartYear: chartYearOf(overview),
    chartYears: yearsAround(Number(todayKey().slice(0, 4))),
    members: uniqueById([...directMembers, ...teamGroups.flatMap((team) => team.members)]),
    teamIds: (overview.teams ?? []).map((team) => team.id),
    teams: teamGroups,
    tasks,
    taskColumns: toTaskColumns(tasks),
    files: pageItems(files).map((file) =>
      toFileRow(file, { canDelete: user.canManage || file.uploaded_by_id === user.id }),
    ),
  }
}
