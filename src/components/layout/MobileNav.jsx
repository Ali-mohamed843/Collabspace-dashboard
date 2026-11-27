import { useState } from 'react'
import { NavLink } from 'react-router'
import {
  ChartColumn,
  CalendarDays,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Menu,
  MessagesSquare,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { useNavItems } from '@/components/layout/use-nav-items'
import { Drawer, IconButton } from '@/components/ui'
import { cx } from '@/lib/classes'

const ICONS = {
  [ROUTES.dashboard]: LayoutDashboard,
  [ROUTES.projects]: FolderKanban,
  [ROUTES.tasks]: ListChecks,
  [ROUTES.chats]: MessagesSquare,
  [ROUTES.meetings]: CalendarDays,
  [ROUTES.teams]: UsersRound,
  [ROUTES.reports]: ChartColumn,
  [ROUTES.admin]: ShieldCheck,
}

const linkClasses = ({ isActive }) =>
  cx(
    'flex h-12 items-center gap-3 rounded-control px-4 text-base transition-colors',
    isActive ? 'bg-brand-500 font-medium text-white' : 'text-gray-900 hover:bg-gray-100',
  )

export function MobileNav() {
  const items = useNavItems()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <>
      <IconButton
        label="Open menu"
        icon={Menu}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="-ml-2 xl:hidden"
      />
      <Drawer open={open} onClose={close} title="Menu" side="left">
        <nav aria-label="Main">
          <ul className="flex flex-col gap-1">
            {items.map((item) => {
              const Icon = ICONS[item.to]
              return (
                <li key={item.to}>
                  <NavLink to={item.to} end={item.end} onClick={close} className={linkClasses}>
                    {Icon ? <Icon className="size-5 shrink-0" aria-hidden="true" /> : null}
                    {item.label}
                  </NavLink>
                </li>
              )
            })}
          </ul>
        </nav>
      </Drawer>
    </>
  )
}
