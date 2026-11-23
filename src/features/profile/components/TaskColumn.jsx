import { Badge, Card } from '@/components/ui'
import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

export function TaskColumn({ title, tone, tasks, emptyText }) {
  return (
    <Card padded={false} className="overflow-hidden">
      <header className={cx('flex items-center justify-between px-5 py-3', SOFT_TONES[tone])}>
        <h2 className="text-sm font-semibold">{title}</h2>
        <span className="text-xs font-medium">{tasks.length}</span>
      </header>
      {tasks.length > 0 ? (
        <ul className="divide-y divide-gray-100">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-start justify-between gap-2 px-5 py-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">{task.title}</p>
                <p className="text-xs text-gray-500">
                  {task.projectName} ·{' '}
                  {task.dueDate ? `Due ${formatShortDate(task.dueDate)}` : 'No due date'}
                </p>
              </div>
              <div className="flex shrink-0 flex-col items-end gap-1">
                <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
                <Badge tone={task.status.tone}>{task.status.label}</Badge>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-6 text-center text-xs text-gray-500">{emptyText}</p>
      )}
    </Card>
  )
}
