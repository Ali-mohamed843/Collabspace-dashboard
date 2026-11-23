import { UsersRound } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'
import { pluralize } from '@/lib/format'

export function TeamsCard({ teams }) {
  return (
    <Card>
      <CardHeader title="Teams" />
      {teams.length === 0 ? <CardEmptyText>You aren't in a team yet.</CardEmptyText> : null}
      <ul className="flex flex-col gap-3">
        {teams.map((team) => (
          <li key={team.id} className="flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-purple-50 text-purple-700">
              <UsersRound className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900">{team.name}</p>
              <p className="text-xs text-gray-500">
                {pluralize(team.membersCount, 'member')} ·{' '}
                {pluralize(team.projectsCount, 'project')}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  )
}
