import { Card, CardHeader, ProgressBar } from '@/components/ui'
import { formatPercent } from '@/lib/format'

export function TeamPerformanceCard({ teams, summary }) {
  return (
    <Card>
      <CardHeader title="Team performance" />
      {summary ? (
        <p className="-mt-3 mb-4 text-xs text-gray-500">
          {summary.total_teams} teams · {summary.total_members} members ·{' '}
          {summary.total_assigned_tasks} assigned tasks
        </p>
      ) : null}
      {teams.length === 0 ? (
        <p className="text-sm text-gray-500">No team data yet.</p>
      ) : (
        <ul className="flex flex-col gap-4">
          {teams.map((team) => (
            <li key={team.id}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <p className="truncate text-sm font-medium text-gray-900">{team.name}</p>
                <span className="text-xs text-gray-500">
                  {team.tasks} done · {team.members}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ProgressBar value={team.completion} label={`${team.name} completion`} />
                <span className="w-10 text-right text-xs text-gray-500">
                  {formatPercent(team.completion)}
                </span>
              </div>
              <p className="mt-1 text-2xs text-gray-400">
                {team.pending} pending · {formatPercent(team.workload)} of all work
              </p>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}
