import { NavLink } from 'react-router'
import { NAV_ITEMS } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { cx } from '@/lib/classes'

const linkClasses = ({ isActive }) =>
  cx(
    'inline-flex h-10 items-center rounded-full px-3.5 text-sm whitespace-nowrap transition-colors',
    isActive ? 'bg-brand-500 text-white' : 'text-gray-900 hover:bg-gray-100',
  )

export function NavTabs() {
  const user = useCurrentUser()
  const items = NAV_ITEMS.filter(
    (item) => (!item.managersOnly || user?.canManage) && (!item.adminOnly || user?.isAdmin),
  )

  return (
    <nav aria-label="Main" className="scrollbar-none min-w-0 overflow-x-auto">
      <ul className="flex flex-wrap items-center gap-1 rounded-card bg-nav-pill p-1 md:flex-nowrap md:rounded-full">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end} className={linkClasses}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
