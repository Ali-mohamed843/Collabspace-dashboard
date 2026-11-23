import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { Avatar } from '@/components/ui'
import { getCurrentUser } from '@/data/users'

export function UserMenu() {
  const user = getCurrentUser()

  return (
    <Link
      to={ROUTES.profile}
      aria-label={`${user.name}, open your profile`}
      className="flex items-center gap-3 rounded-full pl-2 transition-opacity hover:opacity-80"
    >
      <span className="hidden text-right lg:block">
        <span className="block text-sm font-semibold text-gray-900">{user.name}</span>
        <span className="block text-xs text-gray-500">{user.role}</span>
      </span>
      <Avatar user={user} size="md" />
    </Link>
  )
}
