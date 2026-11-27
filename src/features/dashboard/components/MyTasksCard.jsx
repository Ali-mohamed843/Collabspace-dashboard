import { ROUTES } from '@/app/routes'
import { Badge, Card, CardHeader, TextLink } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'
import { formatShortDate } from '@/lib/format'

export function MyTasksCard({ tasks }) {
  return (
    <Card className="flex min-h-0 flex-col">
      <CardHeader title="My Tasks" action={<TextLink to={ROUTES.tasks}>View all</TextLink>} />
      {tasks.length === 0 ? <CardEmptyText>No open tasks assigned to you.</CardEmptyText> : null}
      <ul className="-mr-2 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-2">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-control border border-gray-100 p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">{task.title}</p>
                <p className="truncate text-xs text-gray-500">
                  {task.projectName} ·{' '}
                  {task.dueDate ? `Due ${formatShortDate(task.dueDate)}` : 'No due date'}
                </p>
              </div>
              <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
            </div>
            <Badge tone={task.status.tone} className="mt-2.5">
              {task.status.label}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}
