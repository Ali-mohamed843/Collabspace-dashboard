import { useEffect, useId, useRef, useState } from 'react'
import { useFetcher, useNavigate } from 'react-router'
import {
  CalendarDays,
  FileText,
  FolderKanban,
  ListChecks,
  Search,
  UserRound,
  UsersRound,
  X,
} from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { SearchResultItem } from '@/components/layout/SearchResultItem'
import { IconButton } from '@/components/ui'
import { TEXT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'

const MIN_QUERY_LENGTH = 2
const DEBOUNCE_MS = 250
const GROUP_LOOKS = {
  projects: { icon: FolderKanban, tone: 'brand' },
  users: { icon: UserRound, tone: 'success' },
  tasks: { icon: ListChecks, tone: 'purple' },
  meetings: { icon: CalendarDays, tone: 'warning' },
  teams: { icon: UsersRound, tone: 'pink' },
  files: { icon: FileText, tone: 'neutral' },
}
const FALLBACK_LOOK = { icon: Search, tone: 'neutral' }

export function GlobalSearch() {
  const fetcher = useFetcher({ key: 'global-search' })
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const listboxId = useId()
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filter, setFilter] = useState('all')
  const load = fetcher.load
  const trimmed = query.trim()
  const ready = trimmed.length >= MIN_QUERY_LENGTH
  const fresh = fetcher.data?.query === trimmed
  const allGroups = ready && fresh ? fetcher.data.groups : []
  const total = ready && fresh ? fetcher.data.total : 0
  const filtered = allGroups.filter((group) => group.id === filter)
  const groups = filtered.length > 0 ? filtered : allGroups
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
          <span className="sr-only">Search projects, tasks, meetings, teams, files and people</span>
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
              setFilter('all')
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            className="h-10 w-full rounded-full border-2 border-transparent bg-nav-pill pr-9 pl-9 text-sm text-gray-900 shadow-popover placeholder:text-gray-900 focus:border-brand-500 focus:bg-surface focus:outline-none md:shadow-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => {
                setQuery('')
                inputRef.current?.focus()
              }}
              className={cx(
                'absolute grid size-6 place-items-center rounded-full text-brand-600 hover:bg-brand-50',
                mobileOpen ? 'right-9' : 'right-2',
              )}
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          ) : null}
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
          <div className="absolute right-0 left-0 z-30 mt-2 overflow-hidden rounded-card border border-gray-100 bg-surface shadow-popover md:right-auto md:w-[min(30rem,calc(100vw-2rem))]">
            {allGroups.length > 0 ? (
              <div className="border-b border-gray-100 px-4 pt-3 pb-2">
                <div className="mb-2.5 flex items-baseline justify-between gap-3">
                  <p className="text-sm font-semibold text-gray-900" role="status">
                    Found {total} {total === 1 ? 'result' : 'results'}
                  </p>
                  <p className="text-xs text-gray-400">Scroll to explore</p>
                </div>
                <div
                  role="group"
                  aria-label="Filter results"
                  className="scrollbar-none -mx-4 flex gap-2 overflow-x-auto px-4 pb-1"
                >
                  {[{ id: 'all', label: 'All', count: total }, ...allGroups].map((group) => {
                    const selected =
                      group.id === 'all' ? filtered.length === 0 : filter === group.id
                    return (
                      <button
                        key={group.id}
                        type="button"
                        aria-pressed={selected}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => {
                          setFilter(group.id)
                          setActive(0)
                        }}
                        className={cx(
                          'shrink-0 rounded-full border px-3.5 py-1.5 text-sm whitespace-nowrap transition-colors',
                          selected
                            ? 'border-brand-500 bg-brand-500 font-medium text-white'
                            : 'border-gray-200 text-gray-700 hover:bg-gray-50',
                        )}
                      >
                        {group.label} ({group.count})
                      </button>
                    )
                  })}
                </div>
              </div>
            ) : null}
            <div
              id={listboxId}
              role="listbox"
              aria-label="Search results"
              className="max-h-[28rem] overflow-y-auto p-1.5"
            >
              {groups.map((group, groupIndex) => {
                const look = GROUP_LOOKS[group.id] ?? FALLBACK_LOOK
                const Icon = look.icon
                return (
                  <div
                    key={group.id}
                    role="group"
                    aria-label={group.label}
                    className={cx('py-1', groupIndex > 0 && 'mt-1 border-t border-gray-100 pt-2')}
                  >
                    <p
                      className={cx(
                        'flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold tracking-wide uppercase',
                        TEXT_TONES[look.tone],
                      )}
                    >
                      <Icon className="size-3.5" aria-hidden="true" />
                      {group.label} ({group.count})
                    </p>
                    {group.items.map((item) => {
                      const position = positions.get(item.id)
                      return (
                        <SearchResultItem
                          key={item.id}
                          item={item}
                          icon={Icon}
                          tone={look.tone}
                          active={position === active}
                          onHover={() => setActive(position)}
                          onChoose={() => go(item)}
                        />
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
          </div>
        ) : null}
      </div>
    </>
  )
}
