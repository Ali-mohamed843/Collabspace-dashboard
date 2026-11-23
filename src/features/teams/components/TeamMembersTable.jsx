import { Crown, UserMinus } from 'lucide-react'
import { Avatar, Badge, Card, ConfirmAction } from '@/components/ui'
import { MemberRoleSelect } from '@/features/teams/components/MemberRoleSelect'
import { formatFullDate } from '@/lib/format'

export function TeamMembersTable({ team, roles, canManage }) {
  if (team.members.length === 0) {
    return (
      <Card>
        <p className="py-6 text-center text-sm text-gray-500">No members yet.</p>
      </Card>
    )
  }

  return (
    <Card padded={false} className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl text-left text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              {['Member', 'Role in team', 'Joined'].map((column) => (
                <th key={column} scope="col" className="px-5 py-3 font-medium">
                  {column}
                </th>
              ))}
              {canManage ? (
                <th scope="col" className="px-5 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {team.members.map((member) => (
              <tr key={member.id}>
                <th scope="row" className="px-5 py-3 font-normal">
                  <span className="flex items-center gap-3">
                    <Avatar user={member} />
                    <span className="min-w-0">
                      <span className="flex items-center gap-1 truncate font-medium text-gray-900">
                        {member.name}
                        {member.isLeader ? (
                          <Crown className="size-3.5 text-warning-500" aria-label="Team leader" />
                        ) : null}
                      </span>
                      <span className="block truncate text-xs text-gray-500">
                        {member.jobTitle || member.email}
                      </span>
                    </span>
                  </span>
                </th>
                <td className="px-5 py-3">
                  {canManage ? (
                    <MemberRoleSelect teamId={team.id} member={member} roles={roles} />
                  ) : (
                    <Badge tone={member.isLeader ? 'warning' : 'neutral'}>{member.role}</Badge>
                  )}
                </td>
                <td className="px-5 py-3 whitespace-nowrap text-gray-600">
                  {member.joinedAt ? formatFullDate(member.joinedAt) : '—'}
                </td>
                {canManage ? (
                  <td className="px-3 py-3 text-right">
                    <ConfirmAction
                      label={`Remove ${member.name} from ${team.name}`}
                      title="Remove member?"
                      description={`${member.name} will no longer be part of ${team.name}.`}
                      confirmLabel="Remove"
                      icon={UserMinus}
                      fields={{ intent: 'remove-member', teamId: team.id, userId: member.id }}
                    />
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
