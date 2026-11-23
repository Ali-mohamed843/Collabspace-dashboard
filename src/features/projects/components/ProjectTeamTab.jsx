import { useState } from 'react'
import { Crown, Plus, UsersRound, X } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import {
  Avatar,
  Button,
  Card,
  CardHeader,
  ConfirmAction,
  EmptyState,
  ProgressBar,
} from '@/components/ui'
import { AddTeamsDialog } from '@/features/projects/components/AddTeamsDialog'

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
      <div className="grid gap-4 lg:grid-cols-2">
        {project.teams.map((team) => (
          <Card key={team.id}>
            <CardHeader
              title={team.name}
              action={
                canManage ? (
                  <ConfirmAction
                    label={`Remove ${team.name} from this project`}
                    title="Remove team?"
                    description={`${team.name} will no longer be assigned to ${project.name}.`}
                    confirmLabel="Remove"
                    icon={X}
                    action={ROUTES.project(project.id)}
                    fields={{ intent: 'remove-team', projectId: project.id, teamId: team.id }}
                  />
                ) : null
              }
            />
            <div className="mb-4 flex items-center gap-2">
              <ProgressBar value={team.progress.ratio} label={`${team.name} task progress`} />
              <span className="text-xs whitespace-nowrap text-gray-500">
                {team.progress.completed}/{team.progress.total} tasks
              </span>
            </div>
            <ul className="flex flex-col gap-3">
              {team.members.map((member) => (
                <li key={member.id} className="flex items-center gap-3">
                  <Avatar user={member} />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1 truncate text-sm font-medium text-gray-900">
                      {member.name}
                      {member.isLeader ? (
                        <Crown className="size-3.5 text-warning-500" aria-label="Team leader" />
                      ) : null}
                    </p>
                    <p className="truncate text-xs text-gray-500">{member.role}</p>
                  </div>
                  <span className="text-xs text-gray-500">{member.tasksRatio} tasks</span>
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
