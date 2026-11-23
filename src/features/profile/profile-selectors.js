import { NOW } from '@/data/calendar'
import { getProjectFileRows } from '@/data/files'
import { PRIORITY } from '@/data/priority'
import { getProject, getProjects } from '@/data/projects'
import { getTaskProgress, getTasksByAssignee, isCompleted } from '@/data/tasks'
import { CURRENT_USER_ID, getCurrentUser } from '@/data/users'
import { ACTIVITIES, AVAILABILITY_OPTIONS, PROFILE } from '@/features/profile/profile-data'
import { formatRelative } from '@/lib/format'

const TABS = [
  { value: 'overview', label: 'Overview' },
  { value: 'tasks', label: 'Tasks' },
  { value: 'files', label: 'Files' },
  { value: 'settings', label: 'Settings' },
]

const MY_TASKS = (getTasksByAssignee().get(CURRENT_USER_ID) ?? []).toSorted((a, b) =>
  a.dueDate.localeCompare(b.dueDate),
)

const toTaskRow = (task) => ({
  id: task.id,
  title: task.title,
  projectName: getProject(task.projectId).name,
  progress: task.progress,
  dueDate: task.dueDate,
  priority: PRIORITY[task.priority],
})

export const getProfileTabs = () => TABS

export const resolveProfileTab = (value) =>
  TABS.some((tab) => tab.value === value) ? value : TABS[0].value

export const getProfileHeader = () => ({
  user: getCurrentUser(),
  joinedAt: PROFILE.joinedAt,
  completedTasks: getTaskProgress(MY_TASKS).completed,
  hoursWorked: PROFILE.hoursWorked,
})

export const getProfileOverview = () => ({
  about: PROFILE.about,
  activities: ACTIVITIES.map((activity) => ({
    id: activity.id,
    text: activity.text,
    when: formatRelative(activity.at, NOW),
  })),
})

export const getProfileTaskLists = () => ({
  todo: MY_TASKS.filter((task) => !isCompleted(task)).map(toTaskRow),
  done: MY_TASKS.filter(isCompleted).map(toTaskRow),
})

export const getProfileFiles = () =>
  getProjects()
    .filter((project) => project.memberIds.includes(CURRENT_USER_ID))
    .flatMap((project) => getProjectFileRows(project.id))
    .toSorted((a, b) => b.uploadedAt.localeCompare(a.uploadedAt))

export const getProfileSettings = () => {
  const user = getCurrentUser()
  return {
    fullName: user.name,
    email: PROFILE.email,
    phone: PROFILE.phone,
    availability: PROFILE.availability,
    availabilityOptions: AVAILABILITY_OPTIONS,
    jobTitle: PROFILE.jobTitle,
    yearsOfExperience: PROFILE.yearsOfExperience,
    currentTeam: PROFILE.currentTeam,
  }
}
