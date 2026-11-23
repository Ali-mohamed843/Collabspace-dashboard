import { getRecentFileRows } from '@/data/files'
import { getUpcomingMeetings } from '@/data/meetings'
import { getProject, getProjects } from '@/data/projects'
import { PRIORITY } from '@/data/priority'
import {
  getProjectTasks,
  getTaskProgress,
  getTasks,
  getTasksByAssignee,
  isCompleted,
} from '@/data/tasks'
import { CURRENT_USER_ID, getUser, getUsers } from '@/data/users'
import { OVERVIEW_MONTHS, OVERVIEW_SERIES, STAT_TRENDS } from '@/features/dashboard/dashboard-data'
import { countWhere } from '@/lib/collections'

const ALL_PROJECTS = 'all'
const isActiveWork = (task) => task.status === 'in-progress' || task.status === 'in-review'

export function getStatCards() {
  const tasks = getTasks()
  const completed = countWhere(tasks, isCompleted)

  return [
    {
      id: 'pending',
      label: 'Pending Tasks',
      value: countWhere(tasks, (task) => task.status === 'todo'),
      tone: 'warning',
      trend: STAT_TRENDS.pending,
    },
    {
      id: 'in-progress',
      label: 'In Progress',
      value: countWhere(tasks, isActiveWork),
      tone: 'brand',
      trend: STAT_TRENDS.inProgress,
    },
    {
      id: 'completed',
      label: 'Completed',
      value: completed,
      tone: 'success',
      trend: STAT_TRENDS.completed,
    },
    {
      id: 'rate',
      label: 'Completion Rate',
      ratio: completed / tasks.length,
      tone: 'brand',
      trend: STAT_TRENDS.rate,
    },
  ]
}

export function getOverviewFilterOptions() {
  const projectOptions = Object.keys(OVERVIEW_SERIES)
    .filter((key) => key !== ALL_PROJECTS)
    .map((projectId) => ({ value: projectId, label: getProject(projectId).name }))
  return [{ value: ALL_PROJECTS, label: 'All Projects' }, ...projectOptions]
}

export const getDefaultOverviewFilter = () => ALL_PROJECTS

export function getOverviewSeries(projectId) {
  return { labels: OVERVIEW_MONTHS, values: OVERVIEW_SERIES[projectId] ?? OVERVIEW_SERIES.all }
}

export function getActiveProjects() {
  return getProjects()
    .filter((project) => project.status === 'active')
    .map((project) => ({
      id: project.id,
      name: project.name,
      progress: getTaskProgress(getProjectTasks(project.id)),
    }))
}

export const getRecentFiles = (limit = 4) => getRecentFileRows(limit)

export function getMyOpenTasks(limit = 4) {
  return getTasks()
    .filter((task) => !isCompleted(task) && task.assigneeIds.includes(CURRENT_USER_ID))
    .toSorted((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, limit)
    .map((task) => ({
      id: task.id,
      title: task.title,
      projectName: getProject(task.projectId).name,
      dueDate: task.dueDate,
      progress: task.progress,
      priority: PRIORITY[task.priority],
    }))
}

export function getTeamProgress(limit = 6) {
  return [...getTasksByAssignee()]
    .map(([userId, tasks]) => ({ user: getUser(userId), progress: getTaskProgress(tasks) }))
    .toSorted((a, b) => b.progress.total - a.progress.total)
    .slice(0, limit)
}

export function getMeetingRows(limit = 3) {
  return getUpcomingMeetings(limit).map((meeting) => ({
    id: meeting.id,
    title: meeting.title,
    startsAt: meeting.startsAt,
    endsAt: meeting.endsAt,
    attendees: getUsers(meeting.attendeeIds),
  }))
}
