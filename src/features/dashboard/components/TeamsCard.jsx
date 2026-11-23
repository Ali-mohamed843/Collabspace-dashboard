import { Avatar, Card, CardHeader, ProgressBar } from '@/components/ui'

export function TeamsCard({ members }) {
  return (
    <Card>
      <CardHeader title="Teams" />
      <div className="mb-2 flex justify-between text-xs font-medium text-gray-400">
        <span>Name</span>
        <span>Tasks</span>
      </div>
      <ul className="flex flex-col gap-3">
        {members.map(({ user, progress }) => (
          <li key={user.id} className="flex items-center gap-3">
            <Avatar user={user} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">{user.name}</p>
              <ProgressBar
                value={progress.ratio}
                label={`${user.name} task progress`}
                className="mt-1"
              />
            </div>
            <span className="text-xs font-medium text-gray-600">
              {progress.completed}/{progress.total}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
