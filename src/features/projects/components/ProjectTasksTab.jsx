import { Link } from 'react-router'
import { CalendarDays, Paperclip, Plus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge } from '@/components/ui'
import { SOLID_TONES, TINT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

export function ProjectTasksTab({ projectId, columns, canManage }) {
  const boardPath = ROUTES.projectBoard(projectId)

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {columns.map((column) => (
        <section
          key={column.id}
          aria-label={column.label}
          className="flex flex-col overflow-hidden rounded-card border border-gray-100 bg-surface shadow-card"
        >
          <header className={cx('flex items-center gap-2 px-4 py-3.5', TINT_TONES[column.tone])}>
            <span
              className={cx('size-1.5 rounded-full', SOLID_TONES[column.tone])}
              aria-hidden="true"
            />
            <h2 className="text-sm font-semibold text-gray-900">{column.label}</h2>
            <span className="ml-auto rounded-full bg-surface px-2 py-0.5 text-xs font-medium text-gray-600">
              {column.tasks.length}
            </span>
          </header>
          <div className="flex flex-1 flex-col gap-3 p-3">
            {canManage ? (
              <Link
                to={boardPath}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-dashed border-brand-400 text-sm font-medium text-brand-600 transition-colors hover:bg-brand-50"
              >
                Add Task
                <Plus className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
            {column.tasks.map((task) => (
              <article key={task.id} className="rounded-control bg-gray-50 p-4">
                <div className="mb-2 flex items-start justify-between gap-2">
                  <h3 className="text-sm font-semibold break-words text-gray-900">{task.title}</h3>
                  <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
                </div>
                {task.description ? (
                  <p className="mb-4 line-clamp-2 text-xs text-gray-600">{task.description}</p>
                ) : null}
                <div className="flex items-center justify-between gap-2">
                  <AvatarStack users={task.assignees} />
                  <span className="flex items-center gap-3 text-xs text-gray-700">
                    {task.attachments > 0 ? (
                      <span className="inline-flex items-center gap-1">
                        {task.attachments}
                        <Paperclip className="size-3.5" aria-label="attachments" />
                      </span>
                    ) : null}
                    <span className="inline-flex items-center gap-1">
                      {task.dueDate ? formatShortDate(task.dueDate) : 'No due date'}
                      <CalendarDays className="size-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
