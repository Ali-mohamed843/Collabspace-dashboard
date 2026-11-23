import { Link } from 'react-router'
import { KanbanSquare } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge, Card, EmptyState, buttonStyles } from '@/components/ui'
import { formatShortDate } from '@/lib/format'

export function ProjectTasksTab({ projectId, tasks }) {
  const boardLink = (
    <Link
      to={ROUTES.projectBoard(projectId)}
      className={buttonStyles({ variant: 'secondary', size: 'sm' })}
    >
      <KanbanSquare className="size-4" aria-hidden="true" />
      Open task board
    </Link>
  )

  if (tasks.length === 0) {
    return (
      <Card>
        <EmptyState icon={KanbanSquare} title="No tasks yet" className="py-8" action={boardLink} />
      </Card>
    )
  }

  return (
    <Card padded={false}>
      <div className="flex justify-end border-b border-gray-100 px-5 py-3">{boardLink}</div>
      <ul className="divide-y divide-gray-100">
        {tasks.map((task) => (
          <li key={task.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
            <div className="min-w-0 flex-1 basis-56">
              <p className="truncate text-sm font-medium text-gray-900">{task.title}</p>
              <p className="text-xs text-gray-500">
                {task.dueDate ? `Due ${formatShortDate(task.dueDate)}` : 'No due date'}
              </p>
            </div>
            <Badge tone={task.status.tone}>{task.status.label}</Badge>
            <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
            <AvatarStack users={task.assignees} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
