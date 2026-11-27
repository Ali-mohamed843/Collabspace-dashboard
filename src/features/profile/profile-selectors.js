import { pageItems, toDateKey, toFileRow } from '@/api/mappers'
import { priorityOf, taskStatusOf } from '@/data/enums'
import { nowIso } from '@/lib/dates'
import { formatRelative } from '@/lib/format'

const TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'files', label: 'Files' },
]

export const getProfileTabs = () => TABS

export const resolveProfileTab = (value) =>
  TABS.some((tab) => tab.value === value) ? value : TABS[0].value

const toTaskRow = (task) => ({
  id: task.id,
  title: task.name,
  projectName: task.project?.name ?? 'No project',
  dueDate: toDateKey(task.due_date),
  priority: priorityOf(task.priority),
  status: taskStatusOf(task.status),
})

const byDueDate = (a, b) => (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')

const describeActivity = (activity) => activity.description ?? activity.action ?? 'Activity'

export function getProfileView({ user, tasks, files, report, activity }) {
  const taskRows = (tasks?.data ?? []).map(toTaskRow).toSorted(byDueDate)
  const todo = []
  const done = []
  for (const task of taskRows) (task.status.apiValue === 'Completed' ? done : todo).push(task)
  const now = nowIso()

  return {
    header: {
      user,
      joinedAt: user.createdAt,
      completedTasks: report?.tasks?.completed ?? done.length,
      productivity: report?.productivity ?? null,
    },
    overview: {
      about: user.about,
      stats: report
        ? [
            { label: 'Assigned tasks', value: report.tasks?.total_assigned ?? 0 },
            { label: 'Overdue', value: report.tasks?.overdue ?? 0 },
            { label: 'On-time rate', value: `${report.tasks?.on_time_rate ?? 0}%` },
            {
              label: 'Meetings attended',
              value: `${report.meetings?.attended ?? 0} of ${report.meetings?.total_invited ?? 0}`,
            },
            { label: 'Files uploaded', value: report.files?.uploaded_count ?? 0 },
          ]
        : [],
      activities: (activity?.items ?? []).map((item) => ({
        id: item.id,
        text: describeActivity(item),
        when: formatRelative(item.created_at, now),
      })),
    },
    lists: { todo, done },
    files: pageItems(files).map((file) =>
      toFileRow(file, { canDelete: file.uploaded_by_id === user.id }),
    ),
  }
}

const currentProjectsOf = (tasks) => {
  const rows = (tasks?.data ?? []).map(toTaskRow)
  const open = rows.filter((task) => task.status.apiValue !== 'Completed')
  const names = [...new Set((open.length > 0 ? open : rows).map((task) => task.projectName))]
  return names.filter((name) => name !== 'No project').join(', ')
}

const toStatusLabel = (status) => {
  const text = String(status ?? '')
    .replaceAll('_', ' ')
    .trim()
  return text ? text[0].toUpperCase() + text.slice(1) : ''
}

export const getEditProfileView = ({ user, tasks }) => ({
  user,
  name: user.name,
  email: user.email,
  phone: user.phone ?? '',
  status: toStatusLabel(user.status),
  jobTitle: user.jobTitle ?? '',
  yearsOfExperience: user.yearsOfExperience ?? 0,
  about: user.about ?? '',
  currentWork: user.currentProject ?? currentProjectsOf(tasks),
  hasAvatar: Boolean(user.avatarUrl),
})

const PHONE_COUNTRIES = [
  { code: 'EG', name: 'Egypt', dial: '20' },
  { code: 'SA', name: 'Saudi Arabia', dial: '966' },
  { code: 'AE', name: 'United Arab Emirates', dial: '971' },
  { code: 'KW', name: 'Kuwait', dial: '965' },
  { code: 'QA', name: 'Qatar', dial: '974' },
  { code: 'GB', name: 'United Kingdom', dial: '44' },
  { code: 'DE', name: 'Germany', dial: '49' },
  { code: 'FR', name: 'France', dial: '33' },
  { code: 'US', name: 'United States', dial: '1' },
]

const BY_LONGEST_DIAL = PHONE_COUNTRIES.toSorted((a, b) => b.dial.length - a.dial.length)

export const getPhoneCountries = () => PHONE_COUNTRIES

export function splitPhone(phone) {
  const raw = String(phone ?? '').trim()
  const digits = raw.replace(/\D/g, '')
  if (raw.startsWith('+')) {
    const country = BY_LONGEST_DIAL.find((candidate) => digits.startsWith(candidate.dial))
    if (country) return { country: country.code, number: digits.slice(country.dial.length) }
  }
  return { country: PHONE_COUNTRIES[0].code, number: digits.replace(/^0+/, '') }
}

export const joinPhone = (countryCode, number) => {
  const digits = String(number ?? '').replace(/\D/g, '')
  if (!digits) return ''
  const country = PHONE_COUNTRIES.find((candidate) => candidate.code === countryCode)
  return `+${country?.dial ?? ''}${digits}`
}
