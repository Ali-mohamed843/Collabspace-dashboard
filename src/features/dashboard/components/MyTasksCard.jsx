import { ROUTES } from '@/app/routes'
import { Badge, Card, CardHeader, ProgressBar, TextLink } from '@/components/ui'
import { formatShortDate, formatPercent } from '@/lib/format'

export function MyTasksCard({ tasks }) {
  return (
    <Card>
      <CardHeader title="My Tasks" action={<TextLink to={ROUTES.tasks}>View all</TextLink>} />
      <ul className="flex flex-col gap-3">
        {tasks.map((task) => (
          <li key={task.id} className="rounded-control border border-gray-100 p-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-900">{task.title}</p>
                <p className="text-xs text-gray-500">
                  {task.projectName} · Due {formatShortDate(task.dueDate)}
                </p>
              </div>
              <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
            </div>
            <div className="mt-2.5 flex items-center gap-2">
              <ProgressBar value={task.progress} label={`${task.title} progress`} />
              <span className="w-9 text-right text-xs text-gray-500">
                {formatPercent(task.progress)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
