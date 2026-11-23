import { useId, useState } from 'react'
import { Check } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { cx } from '@/lib/classes'

export function CheckboxGroup({
  legend,
  name,
  people,
  defaultValues = [],
  error,
  hint,
  emptyText = 'Nobody to choose from yet.',
  className,
}) {
  const errorId = useId()
  const checked = new Set(defaultValues.map(String))
  const [count, setCount] = useState(() => people.filter((p) => checked.has(String(p.id))).length)

  return (
    <fieldset
      aria-describedby={error ? errorId : undefined}
      onChange={(event) =>
        setCount(event.currentTarget.querySelectorAll('input[type=checkbox]:checked').length)
      }
      className={cx('flex flex-col gap-2', className)}
    >
      <legend className="mb-2 flex w-full items-center justify-between text-xs font-medium text-gray-600">
        <span>{legend}</span>
        {people.length > 0 ? (
          <span className="font-normal text-gray-400">{count} selected</span>
        ) : null}
      </legend>
      {people.length === 0 ? (
        <p className="rounded-control border border-dashed border-gray-200 px-3 py-4 text-center text-sm text-gray-500">
          {emptyText}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {people.map((person) => (
            <label
              key={person.id}
              className="relative flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-surface py-1 pr-3 pl-1 text-sm text-gray-700 transition-colors hover:border-brand-300 has-checked:border-brand-500 has-checked:bg-brand-50 has-checked:text-brand-700 has-focus-visible:ring-4 has-focus-visible:ring-brand-100"
            >
              <input
                type="checkbox"
                name={name}
                value={person.id}
                defaultChecked={checked.has(String(person.id))}
                className="peer sr-only"
              />
              <Avatar user={person} size="xs" className="peer-checked:hidden" />
              <span className="hidden size-6 place-items-center rounded-full bg-brand-500 text-white peer-checked:grid">
                <Check className="size-3.5" aria-hidden="true" />
              </span>
              <span className="truncate">{person.name}</span>
              {person.caption ? (
                <span className="hidden text-xs text-gray-400 sm:inline">· {person.caption}</span>
              ) : null}
            </label>
          ))}
        </div>
      )}
      {hint ? <p className="text-xs text-gray-500">{hint}</p> : null}
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </fieldset>
  )
}
