import { useEffect, useEffectEvent, useState } from 'react'
import { useLocation } from 'react-router'
import { X } from 'lucide-react'
import { SearchInput } from '@/components/ui/SearchInput'
import { cx } from '@/lib/classes'

const DEBOUNCE_MS = 300

export function LiveSearchInput({ label, value = '', onSearch, variant, className }) {
  const [text, setText] = useState(value)
  const location = useLocation()
  const report = useEffectEvent((next, startedOn) => {
    if (startedOn === location.key) onSearch(next)
  })
  const trimmed = text.trim()

  useEffect(() => {
    if (trimmed === value.trim()) return undefined
    const startedOn = location.key
    const timer = setTimeout(() => report(trimmed, startedOn), DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [trimmed, value, location.key])

  return (
    <div role="search" className={cx('relative', className)}>
      <SearchInput
        label={label}
        variant={variant}
        value={text}
        maxLength={100}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && text) {
            event.stopPropagation()
            setText('')
          }
        }}
        className="w-full"
      />
      {text ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => setText('')}
          className="absolute top-1/2 right-2 grid size-6 -translate-y-1/2 place-items-center rounded-control text-gray-400 hover:bg-gray-100 hover:text-gray-700"
        >
          <X className="size-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  )
}
