import { countWhere, groupBy } from '@/lib/collections'

export const TASK_STATUS = {
  todo: { label: 'To Do', tone: 'neutral' },
  'in-progress': { label: 'In Progress', tone: 'brand' },
  'in-review': { label: 'In Review', tone: 'purple' },
  completed: { label: 'Completed', tone: 'success' },
}

const task = (id, title, projectId, status, priority, progress, dueDate, assigneeIds) => ({
  id,
  title,
  projectId,
  status,
  priority,
  progress,
  dueDate,
  assigneeIds,
})

const TASKS = [
  task('t-01', 'Update design system tokens', 'p-alpha', 'in-progress', 'high', 0.6, '2025-12-12', [
    'u-mohamed-salah',
    'u-mohamed-ahmed',
  ]),
  task('t-02', 'Build onboarding wizard', 'p-alpha', 'in-progress', 'high', 0.45, '2025-12-18', [
    'u-ramzy-khaled',
  ]),
  task('t-03', 'Sign-up API rate limits', 'p-alpha', 'todo', 'medium', 0, '2025-12-20', [
    'u-sohaib-rady',
  ]),
  task('t-04', 'Status timeline component', 'p-alpha', 'in-review', 'medium', 0.9, '2025-12-11', [
    'u-ramzy-khaled',
    'u-mohamed-salah',
  ]),
  task('t-05', 'Accessibility audit', 'p-alpha', 'completed', 'low', 1, '2025-12-05', [
    'u-mohamed-ahmed',
  ]),
  task('t-06', 'Email verification flow', 'p-alpha', 'completed', 'high', 1, '2025-11-28', [
    'u-sohaib-rady',
  ]),
  task('t-07', 'Landing page redesign', 'p-alpha', 'completed', 'medium', 1, '2025-11-20', [
    'u-mohamed-ahmed',
  ]),
  task('t-08', 'Merge sales data sources', 'p-septioo', 'in-progress', 'high', 0.3, '2025-12-15', [
    'u-anas-mohamed',
    'u-khaled-mousa',
  ]),
  task('t-09', 'Support KPI dashboard', 'p-septioo', 'in-progress', 'medium', 0.15, '2025-12-22', [
    'u-anas-mohamed',
  ]),
  task('t-10', 'Role-based access', 'p-septioo', 'in-review', 'high', 0.85, '2025-12-13', [
    'u-ali-mohamed',
    'u-mohamed-salah',
  ]),
  task('t-11', 'Nightly data sync job', 'p-septioo', 'completed', 'medium', 1, '2025-12-01', [
    'u-khaled-mousa',
  ]),
  task('t-12', 'Export reports to PDF', 'p-septioo', 'todo', 'low', 0, '2026-01-10', [
    'u-ali-mohamed',
  ]),
  task('t-13', 'Offline task list', 'p-nova', 'in-progress', 'high', 0.5, '2025-12-19', [
    'u-adham-mohamed',
  ]),
  task('t-14', 'Photo report capture', 'p-nova', 'todo', 'medium', 0, '2026-01-08', [
    'u-adham-mohamed',
    'u-mahmoud-farrag',
  ]),
  task('t-15', 'Mobile UI kit', 'p-nova', 'completed', 'medium', 1, '2025-11-30', [
    'u-mahmoud-farrag',
  ]),
  task('t-16', 'Push notifications', 'p-nova', 'in-review', 'low', 0.8, '2025-12-17', [
    'u-ramzy-khaled',
  ]),
  task('t-17', 'Payments provider spike', 'p-orbit', 'completed', 'high', 1, '2025-10-20', [
    'u-sohaib-rady',
  ]),
  task('t-18', 'Invoice migration script', 'p-orbit', 'todo', 'high', 0, '2025-12-30', [
    'u-khaled-mousa',
    'u-sohaib-rady',
  ]),
  task('t-19', 'Survey import', 'p-pulse', 'completed', 'medium', 1, '2025-10-15', ['u-gaia-emam']),
  task('t-20', 'Insights overview page', 'p-pulse', 'completed', 'medium', 1, '2025-11-05', [
    'u-mohamed-ahmed',
    'u-anas-mohamed',
  ]),
  task('t-21', 'Sprint planning notes', 'p-alpha', 'todo', 'low', 0, '2025-12-08', [
    'u-mohamed-salah',
  ]),
  task('t-22', 'QA regression pass', 'p-septioo', 'in-progress', 'medium', 0.2, '2025-12-21', [
    'u-ali-mohamed',
  ]),
  task('t-23', 'Release checklist', 'p-alpha', 'completed', 'low', 1, '2025-12-02', [
    'u-mohamed-salah',
  ]),
  task('t-24', 'Stakeholder demo', 'p-septioo', 'todo', 'high', 0, '2025-12-16', [
    'u-mohamed-salah',
    'u-gaia-emam',
  ]),
]

const TASKS_BY_PROJECT = groupBy(TASKS, (item) => item.projectId)
const TASKS_BY_ASSIGNEE = groupBy(TASKS, (item) => item.assigneeIds)

export const isCompleted = (item) => item.status === 'completed'

export const getTasks = () => TASKS

export const getProjectTasks = (projectId) => TASKS_BY_PROJECT.get(projectId) ?? []

export const getTasksByAssignee = () => TASKS_BY_ASSIGNEE

export function getTaskProgress(tasks) {
  const completed = countWhere(tasks, isCompleted)
  return { completed, total: tasks.length, ratio: tasks.length ? completed / tasks.length : 0 }
}
