import { useEffect, useId, useState } from 'react'
import { useFetcher, useNavigate } from 'react-router'
import { Bell, CheckCheck, X } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { IconButton } from '@/components/ui'
import { cx } from '@/lib/classes'

const POLL_MS = 60000

export function NotificationsMenu() {
  const feed = useFetcher({ key: 'notifications-feed' })
  const actions = useFetcher({ key: 'notifications-actions' })
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const load = feed.load
  const unread = feed.data?.unread ?? 0
  const items = feed.data?.items ?? []

  useEffect(() => {
    load(ROUTES.notifications)
    let lastLoad = Date.now()
    const refresh = () => {
      if (document.visibilityState !== 'visible') return
      lastLoad = Date.now()
      load(ROUTES.notifications)
    }
    const refreshIfStale = () => {
      if (Date.now() - lastLoad >= POLL_MS) refresh()
    }
    const timer = setInterval(refresh, POLL_MS)
    document.addEventListener('visibilitychange', refreshIfStale)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refreshIfStale)
    }
  }, [load])

  const act = (fields) => actions.submit(fields, { method: 'post', action: ROUTES.notifications })

  const openItem = (item) => {
    if (!item.read) act({ intent: 'read', id: item.id })
    setOpen(false)
    if (item.to) navigate(item.to)
  }

  return (
    <div
      className="relative"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <IconButton
        label={unread > 0 ? `Notifications, ${unread} unread` : 'Notifications'}
        icon={Bell}
        badge={unread > 0}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
      />
      {open ? (
        <div
          id={panelId}
          className="absolute right-0 z-30 mt-2 flex max-h-96 w-80 max-w-popover flex-col rounded-card border border-gray-100 bg-surface shadow-popover"
        >
          <header className="flex items-center justify-between gap-2 border-b border-gray-100 px-4 py-3">
            <h2 className="text-sm font-semibold text-gray-900">Notifications</h2>
            {unread > 0 ? (
              <button
                type="button"
                onClick={() => act({ intent: 'read-all' })}
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
              >
                <CheckCheck className="size-3.5" aria-hidden="true" />
                Mark all read
              </button>
            ) : null}
          </header>
          {items.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-gray-500">
              {feed.data ? "You're all caught up." : 'Loading…'}
            </p>
          ) : (
            <ul className="min-h-0 flex-1 divide-y divide-gray-100 overflow-y-auto">
              {items.map((item) => (
                <li key={item.id} className="flex items-start gap-2 px-4 py-3">
                  <span
                    className={cx(
                      'mt-1.5 size-2 shrink-0 rounded-full',
                      item.read ? 'bg-transparent' : 'bg-brand-500',
                    )}
                    aria-hidden="true"
                  />
                  <button
                    type="button"
                    onClick={() => openItem(item)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <span className="block text-sm font-medium text-gray-900">
                      {item.title}
                      {item.read ? null : <span className="sr-only"> (unread)</span>}
                    </span>
                    <span className="block text-xs text-gray-600">{item.message}</span>
                    <span className="block text-2xs text-gray-400">{item.when}</span>
                  </button>
                  <button
                    type="button"
                    aria-label={`Dismiss ${item.title}`}
                    onClick={() => act({ intent: 'delete', id: item.id })}
                    className="grid size-7 shrink-0 place-items-center rounded-control text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                  >
                    <X className="size-4" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  )
}
