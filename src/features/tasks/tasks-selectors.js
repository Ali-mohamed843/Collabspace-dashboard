import { pageItems } from '@/api/mappers'
import { PRIORITY, TASK_STATUS, optionsOf, taskStatusKeyOf } from '@/data/enums'

export { getKanbanCards, getTaskBoard, toTeamPeople } from '@/api/task-mapper'

export const readTaskFilters = (searchParams) => ({
  projectId: searchParams.get('project') ?? '',
})

export const getTaskFormOptions = () => ({
  status: optionsOf(TASK_STATUS),
  priority: optionsOf(PRIORITY),
})

export const getTaskFilterOptions = (people) => ({
  status: [
    { value: 'all', label: 'All statuses' },
    ...Object.entries(TASK_STATUS).map(([key, meta]) => ({ value: key, label: meta.label })),
  ],
  priority: [{ value: 'all', label: 'All priorities' }, ...optionsOf(PRIORITY)],
  assignee: [
    { value: 'all', label: 'Anyone' },
    { value: 'me', label: 'Assigned to me' },
    { value: 'unassigned', label: 'Unassigned' },
    ...people.map((person) => ({ value: String(person.id), label: person.name })),
  ],
  overdue: [
    { value: 'any', label: 'Any due date' },
    { value: 'overdue', label: 'Overdue only' },
    { value: 'on-time', label: 'Not overdue' },
  ],
})

export const getDefaultTaskFilters = () => ({
  query: '',
  status: 'all',
  priority: 'all',
  assignee: 'all',
  dueDate: '',
  overdue: 'any',
})

const FILTER_KEYS = ['status', 'priority', 'assignee', 'dueDate', 'overdue']

export const countActiveFilters = (filters) => {
  const defaults = getDefaultTaskFilters()
  return FILTER_KEYS.filter((key) => filters[key] !== defaults[key]).length
}

export const toProjectOptions = (payload) =>
  pageItems(payload).map((project) => ({ value: String(project.id), label: project.name }))

export const statusKeyOfApiValue = (value) => taskStatusKeyOf(value)
