import { countProjectFiles, getProjectFileRows } from '@/data/files'
import { PRIORITY } from '@/data/priority'
import { PROJECT_STATUS, getProject, getProjects } from '@/data/projects'
import { TASK_STATUS, getProjectTasks, getTaskProgress } from '@/data/tasks'
import { getUsers } from '@/data/users'
import { countWhere } from '@/lib/collections'

const ANY = 'all'

const toOptions = (meta, anyLabel) => [
  { value: ANY, label: anyLabel },
  ...Object.entries(meta).map(([value, { label }]) => ({ value, label })),
]

const SORTERS = {
  newest: { label: 'Newest', compare: (a, b) => b.startDate.localeCompare(a.startDate) },
  deadline: { label: 'Deadline', compare: (a, b) => a.deadline.localeCompare(b.deadline) },
  name: { label: 'Name', compare: (a, b) => a.name.localeCompare(b.name) },
  priority: { label: 'Priority', compare: (a, b) => a.priority.rank - b.priority.rank },
}

const DETAIL_TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'team', label: 'Team' },
  { value: 'files', label: 'Files' },
]

const PROJECT_ROWS = getProjects().map((project) => ({
  id: project.id,
  name: project.name,
  searchText: `${project.name} ${project.description}`.toLowerCase(),
  statusKey: project.status,
  priorityKey: project.priority,
  status: PROJECT_STATUS[project.status],
  priority: PRIORITY[project.priority],
  startDate: project.startDate,
  deadline: project.deadline,
  filesCount: countProjectFiles(project.id),
  members: getUsers(project.memberIds),
}))

export const getDefaultProjectFilters = () => ({
  query: '',
  status: ANY,
  priority: ANY,
  sort: 'newest',
})

export const getProjectFilterOptions = () => ({
  status: toOptions(PROJECT_STATUS, 'All statuses'),
  priority: toOptions(PRIORITY, 'All priorities'),
  sort: Object.entries(SORTERS).map(([value, { label }]) => ({ value, label })),
})

export function getProjectRows({ query, status, priority, sort }) {
  const needle = query.trim().toLowerCase()
  return PROJECT_ROWS.filter(
    (row) =>
      (status === ANY || row.statusKey === status) &&
      (priority === ANY || row.priorityKey === priority) &&
      (needle === '' || row.searchText.includes(needle)),
  ).toSorted(SORTERS[sort].compare)
}

export const getProjectDetailTabs = () => DETAIL_TABS

export const resolveProjectDetailTab = (value) =>
  DETAIL_TABS.some((tab) => tab.value === value) ? value : DETAIL_TABS[0].value

export function getProjectDetail(projectId) {
  const project = getProject(projectId)
  if (!project) return null

  const tasks = getProjectTasks(project.id)

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    status: PROJECT_STATUS[project.status],
    priority: PRIORITY[project.priority],
    startDate: project.startDate,
    deadline: project.deadline,
    members: getUsers(project.memberIds),
    progress: getTaskProgress(tasks),
    statusBreakdown: Object.entries(TASK_STATUS).map(([key, meta]) => ({
      label: meta.label,
      tone: meta.tone,
      value: countWhere(tasks, (task) => task.status === key),
    })),
    tasks: tasks
      .toSorted((a, b) => a.dueDate.localeCompare(b.dueDate))
      .map((task) => ({
        id: task.id,
        title: task.title,
        status: TASK_STATUS[task.status],
        priority: PRIORITY[task.priority],
        dueDate: task.dueDate,
        progress: task.progress,
        assignees: getUsers(task.assigneeIds),
      })),
    files: getProjectFileRows(project.id),
  }
}
