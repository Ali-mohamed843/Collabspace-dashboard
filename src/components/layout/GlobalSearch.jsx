import { useEffect, useId, useRef, useState } from 'react'
import { useFetcher, useNavigate } from 'react-router'
import { FileText, FolderKanban, Search, UserRound, UsersRound, X } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { IconButton } from '@/components/ui'
import { cx } from '@/lib/classes'

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_MS = 250
const GROUP_ICONS = {
  projects: FolderKanban,
  teams: UsersRound,
  files: FileText,
  people: UserRound,
}

export function GlobalSearch() {
  const fetcher = useFetcher({ key: 'global-search' })
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const listboxId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const load = fetcher.load
  const trimmed = query.trim()
  const ready = trimmed.length >= MIN_QUERY_LENGTH
  const fresh = fetcher.data?.query === trimmed
  const groups = ready && fresh ? fetcher.data.groups : []
  const items = groups.flatMap((group) => group.items)
  const positions = new Map(items.map((item, position) => [item.id, position]))
  const loading = ready && (!fresh || fetcher.state !== 'idle')
  const showPanel = open && ready

  useEffect(() => {
    if (trimmed.length < MIN_QUERY_LENGTH) return undefined
    const timer = setTimeout(() => load(ROUTES.search(trimmed)), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [trimmed, load])

  const close = () => {
    setOpen(false)
    setMobileOpen(false)
  }

  const go = (item) => {
    if (!item) return
    setQuery('')
    close()
    navigate(item.to)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowDown' && items.length > 0) {
      event.preventDefault()
      setOpen(true)
      setActive((current) => (current + 1) % items.length)
    } else if (event.key === 'ArrowUp' && items.length > 0) {
      event.preventDefault()
      setActive((current) => (current - 1 + items.length) % items.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      go(items[active] ?? items[0])
    } else if (event.key === 'Escape') {
      if (query) setQuery('')
      else close()
    }
  }

  return (
    <>
      <IconButton
        label="Search"
        icon={Search}
        className="md:hidden"
        onClick={() => {
          setMobileOpen(true)
          setTimeout(() => inputRef.current?.focus(), 0)
        }}
      />
      <div
        className={cx(
          'md:relative md:block md:w-64',
          mobileOpen ? 'fixed inset-x-4 top-3 z-40 block' : 'hidden',
        )}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) close()
        }}
      >
        <label className="relative flex items-center">
          <span className="sr-only">Search projects, teams, files and people</span>
          <Search
            className="pointer-events-none absolute left-3 size-4 text-gray-400"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={showPanel}
            aria-controls={listboxId}
            aria-autocomplete="list"
            aria-activedescendant={showPanel && items[active] ? items[active].id : undefined}
            value={query}
            maxLength={100}
            placeholder="Search"
            autoComplete="off"
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className="h-10 w-full rounded-control border border-gray-200 bg-surface pr-9 pl-9 text-sm text-gray-900 shadow-popover placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100 md:shadow-none"
          />
          {mobileOpen ? (
            <button
              type="button"
              aria-label="Close search"
              onClick={close}
              className="absolute right-2 grid size-7 place-items-center rounded-control text-gray-500 md:hidden"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
        </label>
        {showPanel ? (
          <div
            id={listboxId}
            role="listbox"
            aria-label="Search results"
            className="absolute right-0 left-0 z-30 mt-2 max-h-96 overflow-y-auto rounded-card border border-gray-100 bg-surface p-1.5 shadow-popover md:left-auto md:w-96"
          >
            {groups.map((group) => {
              const Icon = GROUP_ICONS[group.id] ?? Search
              return (
                <div key={group.id} role="group" aria-label={group.label} className="py-1">
                  <p className="px-3 py-1 text-2xs font-semibold tracking-wide text-gray-400 uppercase">
                    {group.label}
                  </p>
                  {group.items.map((item) => {
                    const position = positions.get(item.id)
                    return (
                      <div
                        key={item.id}
                        id={item.id}
                        role="option"
                        aria-selected={position === active}
                        tabIndex={-1}
                        onMouseEnter={() => setActive(position)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => go(item)}
                        className={cx(
                          'flex cursor-pointer items-center gap-3 rounded-control px-3 py-2',
                          position === active ? 'bg-brand-50' : 'hover:bg-gray-50',
                        )}
                      >
                        <Icon className="size-4 shrink-0 text-gray-400" aria-hidden="true" />
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium text-gray-900">
                            {item.title}
                          </span>
                          {item.subtitle ? (
                            <span className="block truncate text-xs text-gray-500">
                              {item.subtitle}
                            </span>
                          ) : null}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )
            })}
            {items.length === 0 ? (
              <p role="status" className="px-3 py-6 text-center text-sm text-gray-500">
                {loading ? 'Searching…' : `No results for "${trimmed}".`}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </>
  )
}
