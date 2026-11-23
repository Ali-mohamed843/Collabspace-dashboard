import { useState } from 'react'
import { Link, useLoaderData } from 'react-router'
import { ChevronRight, Pencil, UserPlus } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { Button, ConfirmAction } from '@/components/ui'
import { AddMembersDialog } from '@/features/teams/components/AddMembersDialog'
import { TeamFormDialog } from '@/features/teams/components/TeamFormDialog'
import { TeamMembersTable } from '@/features/teams/components/TeamMembersTable'
import { formatFullDate, pluralize } from '@/lib/format'

export function TeamDetailPage() {
  const { team, roles, candidates } = useLoaderData()
  const { canManage, isAdmin } = useCurrentUser()
  const [dialog, setDialog] = useState(null)
  const close = () => setDialog(null)

  return (
    <>
      <header className="mb-6">
        <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-xs text-gray-500">
          <Link to={ROUTES.teams} className="hover:text-gray-800">
            Teams
          </Link>
          <ChevronRight className="size-3.5" aria-hidden="true" />
          <span aria-current="page" className="text-gray-800">
            {team.name}
          </span>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold text-gray-900">{team.name}</h1>
            <p className="mt-1 max-w-2xl text-sm text-gray-500">
              {team.description || 'No description yet.'}
            </p>
            <p className="mt-1 text-xs text-gray-400">
              {pluralize(team.membersCount, 'member')} ·{' '}
              {pluralize(team.projectsCount, 'active project')}
              {team.creatorName ? ` · Created by ${team.creatorName}` : ''}
              {team.createdAt ? ` on ${formatFullDate(team.createdAt)}` : ''}
            </p>
          </div>
          {canManage ? (
            <div className="flex items-center gap-1">
              <Button size="sm" onClick={() => setDialog('members')}>
                <UserPlus className="size-4" aria-hidden="true" />
                Add members
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setDialog('edit')}>
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </Button>
              {isAdmin ? (
                <ConfirmAction
                  label={`Delete ${team.name}`}
                  title="Delete team?"
                  description={`${team.name} will be deleted. Its projects stay, but they are no longer assigned to this team.`}
                  action={ROUTES.team(team.id)}
                  fields={{ intent: 'delete', teamId: team.id }}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </header>
      <TeamMembersTable team={team} roles={roles} canManage={canManage} />
      {canManage ? (
        <>
          <TeamFormDialog
            open={dialog === 'edit'}
            onClose={close}
            team={team}
            action={ROUTES.team(team.id)}
          />
          <AddMembersDialog
            key={dialog === 'members' ? 'open' : 'closed'}
            open={dialog === 'members'}
            onClose={close}
            teamId={team.id}
            candidates={candidates}
            roles={roles}
          />
        </>
      ) : null}
    </>
  )
}
