import { toDateKey, toPerson } from '@/api/mappers'
import { TASK_STATUS, priorityOf, taskStatusKeyOf } from '@/data/enums'
import { groupBy } from '@/lib/collections'
import { todayKey } from '@/lib/dates'

export const toTaskCard = (task, today) => {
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

export const toTeamPeople = (projectTeams) => {
  const people = new Map()
  for (const team of projectTeams ?? []) {
    for (const member of team.members ?? []) {
      people.set(member.id, {
        ...toPerson(member),
        caption: member.role_in_team ?? '',
        email: member.email ?? '',
      })
    }
  }
  return [...people.values()].toSorted((a, b) => a.name.localeCompare(b.name))
}

const matchesAssignee = (card, assignee, userId) => {
  if (assignee === 'all') return true
  if (assignee === 'me') return card.assigneeId === userId
  if (assignee === 'unassigned') return card.assigneeId === null
  return String(card.assigneeId) === assignee
}

const matchesOverdue = (card, overdue) => {
  if (overdue === 'overdue') return card.overdue
  if (overdue === 'on-time') return !card.overdue
  return true
}

export function getTaskBoard(cards, filters, { userId, moves }) {
  const { query, status, priority, assignee, dueDate, overdue } = filters
  const needle = query.trim().toLowerCase()
  const visible = []
  for (const card of cards) {
    const moved = moves.has(card.id) ? { ...card, statusKey: moves.get(card.id) } : card
    if (
      (status === 'all' || moved.statusKey === status) &&
      (priority === 'all' || card.priorityValue === priority) &&
      matchesAssignee(card, assignee, userId) &&
      (dueDate === '' || card.dueDate === dueDate) &&
      matchesOverdue(card, overdue) &&
      (needle === '' || card.searchText.includes(needle))
    ) {
      visible.push(moved)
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
