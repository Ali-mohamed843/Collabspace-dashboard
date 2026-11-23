import { AvatarStack, Badge, Card, ProgressBar } from '@/components/ui'
import { formatShortDate } from '@/lib/format'

export function ProjectTasksTab({ tasks }) {
  return (
    <Card padded={false}>
      <ul className="divide-y divide-gray-100">
        {tasks.map((task) => (
          <li key={task.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
            <div className="min-w-0 flex-1 basis-56">
              <p className="truncate text-sm font-medium text-gray-900">{task.title}</p>
              <p className="text-xs text-gray-500">Due {formatShortDate(task.dueDate)}</p>
            </div>
            <Badge tone={task.status.tone}>{task.status.label}</Badge>
            <Badge tone={task.priority.tone}>{task.priority.label}</Badge>
            <ProgressBar value={task.progress} label={`${task.title} progress`} className="w-24" />
            <AvatarStack users={task.assignees} />
          </li>
        ))}
      </ul>
    </Card>
  )
}
