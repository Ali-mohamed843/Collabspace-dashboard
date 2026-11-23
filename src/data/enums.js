export const PRIORITY = {
  critical: { label: 'Critical', apiValue: 'Critical', tone: 'danger', rank: 0 },
  high: { label: 'High', apiValue: 'High', tone: 'warning', rank: 1 },
  medium: { label: 'Medium', apiValue: 'Medium', tone: 'brand', rank: 2 },
  low: { label: 'Low', apiValue: 'Low', tone: 'success', rank: 3 },
}

export const TASK_STATUS = {
  todo: { label: 'To Do', apiValue: 'Pending', tone: 'neutral' },
  'in-progress': { label: 'In Progress', apiValue: 'In Progress', tone: 'brand' },
  'in-review': { label: 'In Review', apiValue: 'In Review', tone: 'purple' },
  completed: { label: 'Completed', apiValue: 'Completed', tone: 'success' },
}

export const PROJECT_STATUS = {
  pending: { label: 'Pending', apiValue: 'Pending', tone: 'neutral' },
  'in-progress': { label: 'In Progress', apiValue: 'In Progress', tone: 'brand' },
  'on-hold': { label: 'On Hold', apiValue: 'On Hold', tone: 'warning' },
  completed: { label: 'Completed', apiValue: 'Completed', tone: 'success' },
}

export const MEETING_STATUS = {
  scheduled: { label: 'Scheduled', tone: 'brand' },
  ongoing: { label: 'Ongoing', tone: 'warning' },
  completed: { label: 'Completed', tone: 'success' },
  cancelled: { label: 'Cancelled', tone: 'danger' },
}

export const keyOf = (value) =>
  String(value ?? '')
    .trim()
    .toLowerCase()
    .replaceAll('_', ' ')
    .replaceAll(' ', '-')

const TASK_KEY_ALIASES = { pending: 'todo' }

export const taskStatusOf = (value) =>
  TASK_STATUS[TASK_KEY_ALIASES[keyOf(value)] ?? keyOf(value)] ?? TASK_STATUS.todo

export const taskStatusKeyOf = (value) => TASK_KEY_ALIASES[keyOf(value)] ?? keyOf(value)

export const priorityOf = (value) => PRIORITY[keyOf(value)] ?? PRIORITY.medium

export const projectStatusOf = (value) =>
  PROJECT_STATUS[keyOf(value)] ?? { label: String(value ?? 'Unknown'), tone: 'neutral' }

export const meetingStatusOf = (value) =>
  MEETING_STATUS[keyOf(value)] ?? { label: String(value ?? 'Scheduled'), tone: 'neutral' }

export const optionsOf = (meta, anyLabel) => [
  ...(anyLabel ? [{ value: '', label: anyLabel }] : []),
  ...Object.values(meta).map(({ label, apiValue }) => ({ value: apiValue ?? label, label })),
]
