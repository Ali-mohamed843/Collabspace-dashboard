import { NavLink } from 'react-router'
import { useNavItems } from '@/components/layout/use-nav-items'
import { cx } from '@/lib/classes'

const linkClasses = ({ isActive }) =>
  cx(
    'inline-flex h-10 items-center rounded-full px-3.5 text-sm whitespace-nowrap transition-colors',
    isActive ? 'bg-brand-500 text-white' : 'text-gray-900 hover:bg-gray-100',
  )

export function NavTabs() {
  const items = useNavItems()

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
