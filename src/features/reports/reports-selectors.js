import { getProject, getProjects } from '@/data/projects'
import { getTaskProgress, getTasks, getTasksByAssignee } from '@/data/tasks'
import { countWhere } from '@/lib/collections'
import {
  MONTHS,
  ON_TIME_BY_MONTH,
  PERIOD_OPTIONS,
  PROGRESS_SERIES,
  RATE_TRENDS,
  REPORT_TYPES,
  WORKER_ACTIVITY_BY_MONTH,
} from '@/features/reports/reports-data'

const ALL_PROJECTS = 'all'
const isActiveWork = (task) => task.status === 'in-progress' || task.status === 'in-review'

export function getRateCards() {
  const projects = getProjects()
  const assignments = [...getTasksByAssignee().values()]

  return [
    {
      id: 'tasks',
      label: 'Task Completion Rate',
      ratio: getTaskProgress(getTasks()).ratio,
      trend: RATE_TRENDS.tasks,
    },
    {
      id: 'projects',
      label: 'Projects Completion Rate',
      ratio: countWhere(projects, (project) => project.status === 'done') / projects.length,
      trend: RATE_TRENDS.projects,
    },
    {
      id: 'teams',
      label: 'Teams Activity Rate',
      ratio: countWhere(assignments, (tasks) => tasks.some(isActiveWork)) / assignments.length,
      trend: RATE_TRENDS.teams,
    },
  ]
}

export const getOnTimeBars = () =>
  MONTHS.map((label, index) => ({ label, value: ON_TIME_BY_MONTH[index], tone: 'brand' }))

export function getProgressFilterOptions() {
  const projectOptions = Object.keys(PROGRESS_SERIES)
    .filter((key) => key !== ALL_PROJECTS)
    .map((projectId) => ({ value: projectId, label: getProject(projectId).name }))
  return [{ value: ALL_PROJECTS, label: 'All Projects' }, ...projectOptions]
}

export const getDefaultProgressFilter = () => ALL_PROJECTS

export const getProgressSeries = (projectId) => ({
  labels: MONTHS,
  values: PROGRESS_SERIES[projectId] ?? PROGRESS_SERIES.all,
})

export const getWorkerActivitySeries = () => ({ labels: MONTHS, values: WORKER_ACTIVITY_BY_MONTH })

export const getReportFormOptions = () => ({ types: REPORT_TYPES, periods: PERIOD_OPTIONS })
