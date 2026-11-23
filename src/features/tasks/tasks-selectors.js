import { isOverdue } from '@/data/calendar'
import { PRIORITY } from '@/data/priority'
import { getProject, getProjects } from '@/data/projects'
import { TASK_STATUS, getTasks, isCompleted } from '@/data/tasks'
import { CURRENT_USER_ID, getUsers } from '@/data/users'
import { groupBy } from '@/lib/collections'

const ANY = 'all'

const TASK_CARDS = getTasks()
  .toSorted(
    (a, b) =>
      PRIORITY[a.priority].rank - PRIORITY[b.priority].rank || a.dueDate.localeCompare(b.dueDate),
  )
  .map((task) => {
    const projectName = getProject(task.projectId).name
    return {
      id: task.id,
      title: task.title,
      statusKey: task.status,
      projectId: task.projectId,
      projectName,
      priorityKey: task.priority,
      priority: PRIORITY[task.priority],
      progress: task.progress,
      dueDate: task.dueDate,
      overdue: !isCompleted(task) && isOverdue(task.dueDate),
      assignees: getUsers(task.assigneeIds),
      mine: task.assigneeIds.includes(CURRENT_USER_ID),
      searchText: `${task.title} ${projectName}`.toLowerCase(),
    }
  })

export const getDefaultTaskFilters = () => ({
  query: '',
  project: ANY,
  priority: ANY,
  mineOnly: false,
})

export const getTaskFilterOptions = () => ({
  project: [
    { value: ANY, label: 'All projects' },
    ...getProjects().map((project) => ({ value: project.id, label: project.name })),
  ],
  priority: [
    { value: ANY, label: 'All priorities' },
    ...Object.entries(PRIORITY).map(([value, { label }]) => ({ value, label })),
  ],
})

export function getTaskBoard({ query, project, priority, mineOnly }) {
  const needle = query.trim().toLowerCase()
  const visible = TASK_CARDS.filter(
    (card) =>
      (project === ANY || card.projectId === project) &&
      (priority === ANY || card.priorityKey === priority) &&
      (!mineOnly || card.mine) &&
      (needle === '' || card.searchText.includes(needle)),
  )
  const byStatus = groupBy(visible, (card) => card.statusKey)

  return {
    total: visible.length,
    columns: Object.entries(TASK_STATUS).map(([key, meta]) => ({
      id: key,
      label: meta.label,
      tone: meta.tone,
      cards: byStatus.get(key) ?? [],
    })),
  }
}
