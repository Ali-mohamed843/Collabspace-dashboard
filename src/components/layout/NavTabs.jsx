import { NavLink } from 'react-router'
import { NAV_ITEMS } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'
import { cx } from '@/lib/classes'

const linkClasses = ({ isActive }) =>
  cx(
    'rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors',
    isActive ? 'bg-brand-500 text-white' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900',
  )

export function NavTabs() {
  const user = useCurrentUser()
  const items = NAV_ITEMS.filter((item) => !item.managersOnly || user?.canManage)

  return (
    <nav aria-label="Main" className="scrollbar-none min-w-0 overflow-x-auto">
      <ul className="flex flex-wrap items-center gap-1 rounded-card bg-gray-50 p-1 md:flex-nowrap md:rounded-full">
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
