import { pageItems, toDateKey, toPerson } from '@/api/mappers'
import { PRIORITY, TASK_STATUS, optionsOf, priorityOf, taskStatusKeyOf } from '@/data/enums'
import { groupBy } from '@/lib/collections'
import { todayKey } from '@/lib/dates'

export const readTaskFilters = (searchParams) => ({
  projectId: searchParams.get('project') ?? '',
})

export const getTaskFormOptions = () => ({
  status: optionsOf(TASK_STATUS),
  priority: optionsOf(PRIORITY),
})

export const getTaskFilterOptions = () => ({
  priority: [{ value: 'all', label: 'All priorities' }, ...optionsOf(PRIORITY)],
})

export const getDefaultTaskFilters = () => ({ query: '', priority: 'all', mineOnly: false })

export const toProjectOptions = (payload) =>
  pageItems(payload).map((project) => ({ value: String(project.id), label: project.name }))

const toTaskCard = (task, today) => {
  const statusKey = taskStatusKeyOf(task.status)
  const dueDate = toDateKey(task.due_date)
  const priority = priorityOf(task.priority)
  return {
    id: task.id,
    title: task.name,
    description: task.description ?? '',
    statusKey,
    statusValue: TASK_STATUS[statusKey]?.apiValue ?? 'Pending',
    priority,
    priorityValue: priority.apiValue,
    dueDate,
    overdue: statusKey !== 'completed' && dueDate !== null && dueDate < today,
    assigneeId: task.assignee?.id ?? null,
    assignees: task.assignee ? [toPerson(task.assignee)] : [],
    attachments: task.attachments_count ?? 0,
    searchText: `${task.name} ${task.description ?? ''} ${task.assignee?.name ?? ''}`.toLowerCase(),
  }
}

const byPriorityThenDue = (a, b) =>
  a.priority.rank - b.priority.rank || (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')

export const getKanbanCards = (kanban) => {
  const today = todayKey()
  return Object.values(kanban?.columns ?? {})
    .flatMap((column) => column.tasks ?? [])
    .map((task) => toTaskCard(task, today))
    .toSorted(byPriorityThenDue)
}

export const toAssigneeOptions = (projectTeams) => {
  const people = new Map()
  for (const team of projectTeams ?? []) {
    for (const member of team.members ?? []) {
      people.set(member.id, { value: String(member.id), label: member.name })
    }
  }
  return [{ value: '', label: 'Unassigned' }, ...people.values()]
}

export function getTaskBoard(cards, { query, priority, mineOnly }, { userId, moves }) {
  const needle = query.trim().toLowerCase()
  const visible = []
  for (const card of cards) {
    if (
      (priority === 'all' || card.priorityValue === priority) &&
      (!mineOnly || card.assigneeId === userId) &&
      (needle === '' || card.searchText.includes(needle))
    ) {
      visible.push(moves.has(card.id) ? { ...card, statusKey: moves.get(card.id) } : card)
    }
  }
  const byStatus = groupBy(visible, (card) => card.statusKey)

  return {
    total: visible.length,
    columns: Object.entries(TASK_STATUS).map(([key, meta]) => ({
      id: key,
      label: meta.label,
      apiValue: meta.apiValue,
      tone: meta.tone,
      cards: byStatus.get(key) ?? [],
    })),
  }
}

export const statusKeyOfApiValue = (value) => taskStatusKeyOf(value)
