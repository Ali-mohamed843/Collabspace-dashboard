import { Avatar } from '@/components/ui/Avatar'

export function MemberList({ members }) {
  return (
    <ul className="flex flex-col gap-3">
      {members.map((member) => (
        <li key={member.id} className="flex items-center gap-3">
          <Avatar user={member} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-900">{member.name}</p>
            <p className="truncate text-xs text-gray-500">{member.role}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}
