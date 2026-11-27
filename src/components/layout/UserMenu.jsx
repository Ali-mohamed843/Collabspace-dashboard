import { useId, useState } from 'react'
import { Form, Link, useRouteLoaderData } from 'react-router'
import { LogOut, Pencil, UserRound } from 'lucide-react'
import { ROUTE_IDS, ROUTES } from '@/app/routes'
import { Avatar } from '@/components/ui'

const ITEM_CLASSES =
  'flex w-full items-center gap-2 rounded-control px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50'

export function UserMenu() {
  const user = useRouteLoaderData(ROUTE_IDS.app)
  const [open, setOpen] = useState(false)
  const panelId = useId()

  if (!user) return null

  const close = () => setOpen(false)

  return (
    <div
      className="relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape') close()
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={`${user.name}, account menu`}
        onClick={() => setOpen((current) => !current)}
        className="flex items-center gap-3 rounded-full pl-2 transition-opacity hover:opacity-80"
      >
        <span className="hidden text-right lg:block">
          <span className="block text-sm font-semibold text-gray-900">{user.name}</span>
          <span className="block text-xs text-gray-500">{user.role}</span>
        </span>
        <Avatar user={user} size="md" />
      </button>
      {open ? (
        <div
          id={panelId}
          className="absolute right-0 z-30 mt-2 w-52 rounded-card border border-gray-100 bg-surface p-1.5 shadow-popover"
        >
          <div className="px-3 py-2">
            <p className="truncate text-sm font-semibold text-gray-900">{user.name}</p>
            <p className="truncate text-xs text-gray-500">{user.email}</p>
          </div>
          <Link to={ROUTES.profile} onClick={close} className={ITEM_CLASSES}>
            <UserRound className="size-4" aria-hidden="true" />
            Profile
          </Link>
          <Link to={ROUTES.editProfile} onClick={close} className={ITEM_CLASSES}>
            <Pencil className="size-4" aria-hidden="true" />
            Edit profile
          </Link>
          <Form
            method="post"
            action={ROUTES.signOut}
            className="mt-1 border-t border-gray-100 pt-1"
          >
            <button type="submit" className={ITEM_CLASSES}>
              <LogOut className="size-4" aria-hidden="true" />
              Sign out
            </button>
          </Form>
        </div>
      ) : null}
    </div>
  )
}
