import { useFetcher } from 'react-router'
import { Select } from '@/components/ui'

export function MemberRoleSelect({ teamId, member, roles }) {
  const fetcher = useFetcher()
  const value = fetcher.formData?.get('role_in_team') ?? member.role
  const failed = fetcher.state === 'idle' && fetcher.data?.ok === false

  return (
    <span className="flex flex-col gap-1">
      <Select
        label={`Role of ${member.name}`}
        options={roles.options}
        value={value}
        onChange={(role) =>
          fetcher.submit(
            {
              intent: 'change-role',
              teamId: String(teamId),
              userId: String(member.id),
              role_in_team: role,
            },
            { method: 'post' },
          )
        }
      />
      {failed ? <span className="text-2xs text-danger-700">{fetcher.data.formError}</span> : null}
    </span>
  )
}
