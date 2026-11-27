import { useState } from 'react'
import { Crown, Plus, UsersRound, X } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Avatar, Button, Card, ConfirmAction, EmptyState, ProgressBar } from '@/components/ui'
import { TEXT_TONES, TINT_TONES } from '@/components/ui/tones'
import { AddTeamsDialog } from '@/features/projects/components/AddTeamsDialog'
import { cx } from '@/lib/classes'
import { formatPercent } from '@/lib/format'

export function ProjectTeamTab({ project, allTeams, canManage }) {
  const [adding, setAdding] = useState(false)
  const assigned = new Set(project.teamIds)
  const available = allTeams.filter((team) => !assigned.has(team.id))

  return (
    <div className="flex flex-col gap-4">
      {canManage ? (
        <div className="flex justify-end">
          <Button size="sm" onClick={() => setAdding(true)} disabled={available.length === 0}>
            <Plus className="size-4" aria-hidden="true" />
            Add teams
          </Button>
        </div>
      ) : null}
      {project.teams.length === 0 ? (
        <Card>
          <EmptyState icon={UsersRound} title="No teams on this project yet" className="py-8" />
        </Card>
      ) : null}
      <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {project.teams.map((team) => (
          <Card key={team.id} padded={false} className="overflow-hidden">
            <header className={cx('flex items-center gap-2 px-4 py-4', TINT_TONES[team.tone])}>
              <h2 className="min-w-0 flex-1 truncate text-lg font-medium text-gray-900">
                {team.name}
              </h2>
              <span className={cx('text-xs whitespace-nowrap', TEXT_TONES[team.tone])}>
                {formatPercent(team.progress.ratio)} Completed
              </span>
              {canManage ? (
                <ConfirmAction
                  label={`Remove ${team.name} from this project`}
                  title="Remove team?"
                  description={`${team.name} will no longer be assigned to ${project.name}.`}
                  confirmLabel="Remove"
                  icon={X}
                  action={ROUTES.project(project.id)}
                  fields={{ intent: 'remove-team', projectId: project.id, teamId: team.id }}
                />
              ) : null}
            </header>
            <div className="flex justify-between px-4 pt-3 text-xs text-gray-900">
              <span>Name</span>
              <span>Tasks</span>
            </div>
            <ul className="flex flex-col gap-4 p-4">
              {team.members.map((member) => (
                <li key={member.id} className="flex items-center gap-3">
                  <Avatar user={member} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-sm text-gray-900">
                      <span className="truncate">{member.name}</span>
                      {member.isLeader ? (
                        <Crown
                          className="size-3.5 shrink-0 text-warning-500"
                          aria-label="Team leader"
                        />
                      ) : null}
                      <span className="truncate text-xs text-gray-500">{member.role}</span>
                    </p>
                    <ProgressBar
                      value={member.progress}
                      label={`${member.name} task progress`}
                      className="mt-1.5"
                    />
                  </div>
                  <span className="self-end text-xs text-gray-900">{member.tasksRatio}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      {canManage ? (
        <AddTeamsDialog
          open={adding}
          onClose={() => setAdding(false)}
          projectId={project.id}
          teams={available}
        />
      ) : null}
    </div>
  )
}
