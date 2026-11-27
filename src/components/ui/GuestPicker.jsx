import { useId, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { cx } from '@/lib/classes'

const MAX_SUGGESTIONS = 6

const matches = (person, needle) =>
  `${person.name} ${person.email ?? ''} ${person.caption ?? ''}`.toLowerCase().includes(needle)

export function GuestPicker({
  label = 'Add Guests',
  name,
  people,
  defaultValues = [],
  max = Infinity,
  placeholder = '@Name or email',
  error,
  variant = 'floating',
}) {
  const inputId = useId()
  const listId = useId()
  const byId = new Map(people.map((person) => [String(person.id), person]))
  const [selected, setSelected] = useState(() =>
    defaultValues.map(String).filter((id) => byId.has(id)),
  )
  const [text, setText] = useState('')
  const [open, setOpen] = useState(false)
  const needle = text.trim().replace(/^@/, '').toLowerCase()
  const chosen = new Set(selected)
  const suggestions = people
    .filter((person) => !chosen.has(String(person.id)) && (!needle || matches(person, needle)))
    .slice(0, MAX_SUGGESTIONS)

  const add = (person) => {
    if (!person) return
    const id = String(person.id)
    setSelected((current) => (max === 1 ? [id] : [...current, id].slice(0, max)))
    setText('')
    setOpen(false)
  }

  const remove = (id) => setSelected((current) => current.filter((value) => value !== id))

  return (
    <div className="flex flex-col gap-2">
      {selected.map((id) => (
        <input key={id} type="hidden" name={name} value={id} />
      ))}
      <div
        className={cx(
          'relative flex items-center gap-2 rounded-control pr-1.5 pl-3',
          variant === 'filled' ? 'bg-canvas' : 'border border-gray-200 bg-surface',
          error && 'border-danger-500',
        )}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
      >
        {variant === 'floating' ? (
          <label
            htmlFor={inputId}
            className="absolute -top-2 left-3 bg-surface px-1 text-2xs font-medium text-gray-500"
          >
            {label}
          </label>
        ) : (
          <label htmlFor={inputId} className="sr-only">
            {label}
          </label>
        )}
        <input
          id={inputId}
          role="combobox"
          aria-expanded={open && suggestions.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          value={text}
          autoComplete="off"
          placeholder={people.length === 0 ? 'Nobody to invite yet' : placeholder}
          disabled={people.length === 0}
          onChange={(event) => {
            setText(event.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (event.key === 'Enter') {
              event.preventDefault()
              add(suggestions[0])
            }
            if (event.key === 'Escape') setOpen(false)
          }}
          className="h-12 min-w-0 flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
        />
        <button
          type="button"
          onClick={() => add(suggestions[0])}
          disabled={suggestions.length === 0}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-gray-900 px-5 text-xs font-medium text-white transition-opacity disabled:opacity-40"
        >
          Add
          <Plus className="size-3.5" aria-hidden="true" />
        </button>
        {open && suggestions.length > 0 ? (
          <ul
            id={listId}
            role="listbox"
            className="absolute top-full right-0 left-0 z-10 mt-1 max-h-56 overflow-y-auto rounded-control border border-gray-100 bg-surface p-1 shadow-popover"
          >
            {suggestions.map((person) => (
              <li
                key={person.id}
                role="option"
                aria-selected={false}
                tabIndex={-1}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => add(person)}
                className="flex cursor-pointer items-center gap-2 rounded-control px-2 py-1.5 text-sm hover:bg-gray-50"
              >
                <Avatar user={person} size="xs" />
                <span className="truncate text-gray-900">{person.name}</span>
                <span className="ml-auto truncate text-xs text-gray-400">
                  {person.caption || person.email}
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {selected.length > 0 ? (
        <ul className="flex flex-wrap items-center gap-1.5" aria-label="Selected guests">
          {selected.map((id) => {
            const person = byId.get(id)
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => remove(id)}
                  title={`Remove ${person.name}`}
                  aria-label={`Remove ${person.name}`}
                  className="group relative block rounded-full"
                >
                  <Avatar user={person} size="md" />
                  <span className="absolute -top-1 -right-1 hidden size-4 place-items-center rounded-full bg-gray-900 text-white group-hover:grid group-focus-visible:grid">
                    <X className="size-3" aria-hidden="true" />
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
      {error ? <p className="text-xs text-danger-700">{error}</p> : null}
    </div>
  )
}
