import { pageItems, toDateKey, toMonthlySeries, toPerson, toRatio } from '@/api/mappers'
import { PRIORITY, TASK_STATUS, priorityOf, projectStatusOf } from '@/data/enums'
import { formatPercent, pluralize } from '@/lib/format'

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

const toProjectHealth = (project) => ({
  id: project.id,
  name: project.name,
  status: projectStatusOf(project.status),
  priority: priorityOf(project.priority),
  progress: toRatio(project.progress_percentage),
  deadline: toDateKey(project.deadline),
  delayed: Boolean(project.is_delayed),
  tasks: `${project.completed_tasks_count ?? 0}/${project.tasks_count ?? 0}`,
})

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
    projects: (projects?.projects ?? []).map(toProjectHealth),
    projectOptions: toProjectOptions(projects),
    teams: (teams?.teams ?? []).map(toTeamRow),
    teamSummary: teams?.summary ?? null,
  }
}
