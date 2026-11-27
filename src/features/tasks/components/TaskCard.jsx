import { CalendarDays, Paperclip, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge, ConfirmAction, IconButton, Select } from '@/components/ui'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

const dueLabel = (task) => {
  if (!task.dueDate) return 'No due date'
  return `${task.overdue ? 'Overdue · ' : ''}${formatShortDate(task.dueDate)}`
}

export function TaskCard({ task, statusOptions, canManage, onMove, onEdit }) {
  return (
    <article
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData('text/plain', String(task.id))
        event.dataTransfer.effectAllowed = 'move'
      }}
      className="cursor-grab rounded-control bg-gray-50 p-4 active:cursor-grabbing"
    >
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
          <span
            className={cx(
              'inline-flex items-center gap-1',
              task.overdue && 'font-medium text-danger-700',
            )}
          >
            {dueLabel(task)}
            <CalendarDays className="size-3.5" aria-hidden="true" />
          </span>
        </span>
      </div>
      <div className="mt-3 flex items-center gap-1 border-t border-gray-200 pt-3">
        <Select
          label={`Move ${task.title}`}
          options={statusOptions}
          value={task.statusValue}
          onChange={(status) => onMove(task.id, status)}
          className="flex-1"
        />
        {canManage ? (
          <>
            <IconButton label={`Edit ${task.title}`} icon={Pencil} onClick={() => onEdit(task)} />
            <ConfirmAction
              label={`Delete ${task.title}`}
              title="Delete task?"
              description={`"${task.title}" will be deleted. This can't be undone.`}
              action={ROUTES.tasks}
              fields={{ intent: 'delete', taskId: task.id }}
            />
          </>
        ) : null}
      </div>
    </article>
  )
}
