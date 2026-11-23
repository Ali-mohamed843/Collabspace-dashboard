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
      className="cursor-grab rounded-control border border-gray-100 bg-surface p-3.5 shadow-card active:cursor-grabbing"
    >
      <div className="mb-1 flex items-start justify-between gap-2">
        <h3 className="text-sm font-medium break-words text-gray-900">{task.title}</h3>
        <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
      </div>
      {task.description ? (
        <p className="mb-3 line-clamp-2 text-xs text-gray-500">{task.description}</p>
      ) : null}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span
          className={cx(
            'inline-flex items-center gap-1 text-xs',
            task.overdue ? 'font-medium text-danger-700' : 'text-gray-500',
          )}
        >
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {dueLabel(task)}
        </span>
        <span className="flex items-center gap-2">
          {task.attachments > 0 ? (
            <span className="inline-flex items-center gap-0.5 text-xs text-gray-500">
              <Paperclip className="size-3.5" aria-label="Attachments" />
              {task.attachments}
            </span>
          ) : null}
          <AvatarStack users={task.assignees} />
        </span>
      </div>
      <div className="flex items-center gap-1 border-t border-gray-100 pt-2.5">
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
