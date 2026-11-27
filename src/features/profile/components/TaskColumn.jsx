import { CircleCheck } from 'lucide-react'
import { Badge, Card, ProgressBar } from '@/components/ui'
import { TEXT_TONES, TINT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

export function TaskColumn({ title, tone, tasks, emptyText, done = false }) {
  return (
    <Card padded={false} className="overflow-hidden">
      <header
        className={cx(
          'flex items-center justify-between px-5 py-4',
          done ? TINT_TONES.success : 'bg-gray-100',
        )}
      >
        <h2 className={cx('text-base font-medium', done ? TEXT_TONES[tone] : 'text-gray-900')}>
          {title}
        </h2>
        <span className="text-xs font-medium text-gray-600">{tasks.length}</span>
      </header>
      <div className="flex justify-between px-5 pt-3 text-xs text-gray-900">
        <span>Name</span>
        <span>Tasks</span>
      </div>
      {tasks.length > 0 ? (
        <ul className="flex flex-col gap-4 p-5 pt-3">
          {tasks.map((task) => (
            <li key={task.id}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-sm text-gray-900">{task.title}</p>
                  <p className="text-xs text-gray-500">
                    {task.projectName} ·{' '}
                    {task.dueDate ? `Due ${formatShortDate(task.dueDate)}` : 'No due date'}
                  </p>
                </div>
                {done ? (
                  <CircleCheck className="size-4 shrink-0 text-success-500" aria-label="Done" />
                ) : (
                  <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
                )}
              </div>
              {done ? (
                <ProgressBar
                  value={1}
                  tone="success"
                  label={`${task.title} completed`}
                  className="mt-2"
                />
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <p className="px-5 py-6 text-center text-xs text-gray-500">{emptyText}</p>
      )}
    </Card>
  )
}
