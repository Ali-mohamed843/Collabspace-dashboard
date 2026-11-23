import { CalendarDays } from 'lucide-react'
import { AvatarStack, Badge, ProgressBar } from '@/components/ui'
import { cx } from '@/lib/classes'
import { formatPercent, formatShortDate } from '@/lib/format'

export function TaskCard({ task }) {
  return (
    <article className="rounded-control border border-gray-100 bg-surface p-3.5 shadow-card">
      <div className="mb-1 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium text-gray-900">{task.title}</h3>
        <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
      </div>
      <p className="mb-3 text-xs text-gray-500">{task.projectName}</p>
      <div className="mb-3 flex items-center gap-2">
        <ProgressBar value={task.progress} label={`${task.title} progress`} />
        <span className="w-9 text-right text-xs text-gray-500">{formatPercent(task.progress)}</span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <span
          className={cx(
            'inline-flex items-center gap-1 text-xs',
            task.overdue ? 'font-medium text-danger-700' : 'text-gray-500',
          )}
        >
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {task.overdue ? 'Overdue · ' : ''}
          {formatShortDate(task.dueDate)}
        </span>
        <AvatarStack users={task.assignees} />
      </div>
    </article>
  )
}
