import { pageItems, toDateKey, toFileRow } from '@/api/mappers'
import { priorityOf, taskStatusOf } from '@/data/enums'
import { nowIso } from '@/lib/dates'
import { formatRelative } from '@/lib/format'

const TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'files', label: 'Files' },
  { value: 'settings', label: 'Settings' },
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
  const now = nowIso()

  return {
    header: {
      user,
      joinedAt: user.createdAt,
      completedTasks:
        report?.tasks?.completed ??
        taskRows.filter((task) => task.status.apiValue === 'Completed').length,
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
    lists: {
      todo: taskRows.filter((task) => task.status.apiValue !== 'Completed'),
      done: taskRows.filter((task) => task.status.apiValue === 'Completed'),
    },
    files: pageItems(files).map((file) =>
      toFileRow(file, { canDelete: file.uploaded_by_id === user.id }),
    ),
    settings: {
      name: user.name,
      email: user.email,
      phone: user.phone ?? '',
      jobTitle: user.jobTitle ?? '',
      yearsOfExperience: user.yearsOfExperience ?? 0,
      about: user.about ?? '',
      hasAvatar: Boolean(user.avatarUrl),
      user,
    },
  }
}
