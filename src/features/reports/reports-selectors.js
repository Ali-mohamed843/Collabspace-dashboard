import { pageItems, toDateKey, toMonthlySeries, toPerson, toRatio } from '@/api/mappers'
import { PRIORITY, TASK_STATUS, priorityOf, projectStatusOf } from '@/data/enums'
import { daysBetween, todayKey } from '@/lib/dates'
import { formatFullDate, formatPercent, formatShortDate, pluralize } from '@/lib/format'

const RECENT_MONTHS = 6

const pastMonths = (chart) => {
  const months = (chart?.data ?? []).filter((month) => !month.is_future)
  return months.slice(-RECENT_MONTHS)
}

const getRateCards = ({ tasks, projects, me }) => [
  {
    id: 'tasks',
    label: 'Task Completion Rate',
    ratio: toRatio(tasks?.summary?.completion_rate),
    caption: `${formatPercent(toRatio(tasks?.summary?.on_time_completion_rate))} finished on time`,
  },
  {
    id: 'projects',
    label: 'Projects Completion Rate',
    ratio: toRatio(projects?.summary?.average_completion_rate),
    caption: `${projects?.summary?.completed_projects ?? 0} completed · ${projects?.summary?.delayed_projects ?? 0} delayed`,
  },
  {
    id: 'productivity',
    label: 'Your Productivity',
    ratio: toRatio(me?.productivity?.score),
    caption: me?.productivity?.performance_level ?? 'No data yet',
  },
]

const STATUS_BARS = [
  ['Pending', TASK_STATUS.todo],
  ['In Progress', TASK_STATUS['in-progress']],
  ['In Review', TASK_STATUS['in-review']],
  ['Completed', TASK_STATUS.completed],
]

const RISK_MARGIN = 0.15

const HEALTH = {
  overdue: { label: 'Overdue', tone: 'danger', group: 'overdue', rank: 0 },
  'at-risk': { label: 'At risk', tone: 'warning', group: 'at-risk', rank: 1 },
  'on-track': { label: 'On track', tone: 'success', group: 'on-track', rank: 2 },
  'done-late': { label: 'Done late', tone: 'neutral', group: 'completed', rank: 3 },
  done: { label: 'Done on time', tone: 'neutral', group: 'completed', rank: 3 },
}

export const HEALTH_GROUPS = [
  { id: 'on-track', label: 'On track', tone: 'success' },
  { id: 'at-risk', label: 'At risk', tone: 'warning' },
  { id: 'overdue', label: 'Overdue', tone: 'danger' },
  { id: 'completed', label: 'Completed', tone: 'neutral' },
]

const clampRatio = (value) => Math.min(Math.max(value, 0), 1)

const timeUsedOf = (start, deadline, today) => {
  if (!start || !deadline) return null
  const span = daysBetween(start, deadline)
  return span > 0 ? clampRatio(daysBetween(start, today) / span) : 1
}

const healthOf = ({ status, progress, delayed, deadline, timeUsed }, today) => {
  if (status.apiValue === 'Completed' || progress >= 1) return delayed ? 'done-late' : 'done'
  if (deadline && deadline < today) return 'overdue'
  if (timeUsed !== null && progress + RISK_MARGIN < timeUsed) return 'at-risk'
  return 'on-track'
}

const deadlineTextOf = (health, deadline, today) => {
  if (!deadline) return 'No deadline'
  if (health === 'done' || health === 'done-late') return `Deadline ${formatShortDate(deadline)}`
  const days = daysBetween(today, deadline)
  if (days < 0) return `${pluralize(-days, 'day')} overdue`
  if (days === 0) return 'Due today'
  return `Due in ${pluralize(days, 'day')}`
}

const toProjectHealth = (project, today) => {
  const start = toDateKey(project.start_date)
  const deadline = toDateKey(project.deadline)
  const progress = toRatio(project.progress_percentage)
  const status = projectStatusOf(project.status)
  const delayed = Boolean(project.is_delayed)
  const timeUsed = timeUsedOf(start, deadline, today)
  const health = healthOf({ status, progress, delayed, deadline, timeUsed }, today)
  return {
    id: project.id,
    name: project.name,
    status,
    priority: priorityOf(project.priority),
    progress,
    start,
    deadline,
    timeUsed,
    health: HEALTH[health],
    deadlineText: deadlineTextOf(health, deadline, today),
    deadlineTitle: deadline ? formatFullDate(deadline) : undefined,
    tasks: `${project.completed_tasks_count ?? 0}/${project.tasks_count ?? 0}`,
  }
}

const byHealthThenDeadline = (a, b) =>
  a.health.rank - b.health.rank || (a.deadline ?? '9999').localeCompare(b.deadline ?? '9999')

const toHealthSummary = (projects) =>
  HEALTH_GROUPS.map((group) => ({
    ...group,
    count: projects.filter((project) => project.health.group === group.id).length,
  }))

const toTeamRow = (team) => ({
  id: team.team_id,
  name: team.team_name,
  members: pluralize(team.members_count ?? 0, 'member'),
  completion: toRatio(team.completion_rate),
  tasks: `${team.completed_tasks ?? 0}/${team.total_tasks ?? 0}`,
  pending: team.pending_tasks ?? 0,
  workload: toRatio(team.workload_share_percentage),
})

export const toMemberOptions = (teamsPayload) => {
  const people = new Map()
  for (const team of pageItems(teamsPayload)) {
    for (const member of team.members ?? []) people.set(member.id, member)
  }
  return [...people.values()]
    .map((member) => ({ value: String(member.id), label: member.name }))
    .toSorted((a, b) => a.label.localeCompare(b.label))
}

export const toProjectOptions = (projectsReport) =>
  (projectsReport?.projects ?? []).map((project) => ({
    value: String(project.id),
    label: project.name,
  }))

export const getProductivityCard = (report) => ({
  user: report?.user ? toPerson({ ...report.user, avatar_url: null }) : null,
  jobTitle: report?.user?.job_title ?? null,
  score: toRatio(report?.productivity?.score),
  level: report?.productivity?.performance_level ?? '—',
  stats: [
    { label: 'Assigned', value: report?.tasks?.total_assigned ?? 0 },
    { label: 'Completed', value: report?.tasks?.completed ?? 0 },
    { label: 'Overdue', value: report?.tasks?.overdue ?? 0 },
    { label: 'On time', value: `${report?.tasks?.on_time_rate ?? 0}%` },
    {
      label: 'Meetings',
      value: `${report?.meetings?.attended ?? 0}/${report?.meetings?.total_invited ?? 0}`,
    },
    { label: 'Files', value: report?.files?.uploaded_count ?? 0 },
  ],
})

export const getProjectProgressSeries = (overview) =>
  toMonthlySeries(pastMonths(overview?.chart), 'progress_percentage')

export function getReportsView({ tasks, projects, teams, me }) {
  const today = todayKey()
  const healthProjects = (projects?.projects ?? [])
    .map((project) => toProjectHealth(project, today))
    .toSorted(byHealthThenDeadline)
  const taskMonths = pastMonths(tasks?.chart)
  return {
    rates: getRateCards({ tasks, projects, me }),
    completedBars: taskMonths.map((month) => ({
      label: month.month,
      value: Number(month.completed_tasks) || 0,
      tone: 'brand',
    })),
    createdSeries: toMonthlySeries(taskMonths, 'created_tasks'),
    statusBars: STATUS_BARS.map(([key, status]) => ({
      label: status.label,
      tone: status.tone,
      value: tasks?.by_status?.[key] ?? 0,
    })),
    priorityBars: Object.values(PRIORITY).map((priority) => ({
      label: priority.label,
      tone: priority.tone,
      value: tasks?.by_priority?.[priority.apiValue] ?? 0,
    })),
    projects: healthProjects,
    healthSummary: toHealthSummary(healthProjects),
    projectOptions: toProjectOptions(projects),
    teams: (teams?.teams ?? []).map(toTeamRow),
    teamSummary: teams?.summary ?? null,
  }
}
