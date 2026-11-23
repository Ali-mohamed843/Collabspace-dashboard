import { Link } from 'react-router'
import { Crown, FolderKanban, UsersRound } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Card } from '@/components/ui'
import { pluralize } from '@/lib/format'

export function TeamCard({ team }) {
  return (
    <Card as="article" className="flex h-full flex-col gap-3">
      <div className="flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-purple-50 text-purple-700">
          <UsersRound className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold text-gray-900">
            <Link to={ROUTES.team(team.id)} className="hover:text-brand-600">
              {team.name}
            </Link>
          </h2>
          <p className="line-clamp-2 text-sm text-gray-500">
            {team.description || 'No description yet.'}
          </p>
        </div>
      </div>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-3 text-xs text-gray-500">
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <UsersRound className="size-3.5" aria-hidden="true" />
            {pluralize(team.membersCount, 'member')}
          </span>
          <span className="inline-flex items-center gap-1">
            <FolderKanban className="size-3.5" aria-hidden="true" />
            {pluralize(team.projectsCount, 'project')}
          </span>
        </span>
        {team.leaders.length > 0 ? (
          <span className="inline-flex items-center gap-1">
            <Crown className="size-3.5 text-warning-500" aria-label="Leads" />
            <AvatarStack users={team.leaders} />
          </span>
        ) : (
          <AvatarStack users={team.members} />
        )}
      </div>
    </Card>
  )
}
