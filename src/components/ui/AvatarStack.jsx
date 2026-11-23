import { Avatar } from '@/components/ui/Avatar'

export function AvatarStack({ users, max = 3, size = 'xs' }) {
  const visible = users.slice(0, max)
  const hidden = users.length - visible.length

  return (
    <div className="flex items-center -space-x-2">
      {visible.map((user) => (
        <Avatar key={user.id} user={user} size={size} className="ring-2 ring-surface" />
      ))}
      {hidden > 0 ? (
        <span className="inline-grid size-6 place-items-center rounded-full bg-gray-100 text-2xs font-semibold text-gray-600 ring-2 ring-surface">
          +{hidden}
        </span>
      ) : null}
    </div>
  )
}
