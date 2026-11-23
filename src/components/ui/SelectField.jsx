import { useId } from 'react'
import { ChevronDown } from 'lucide-react'
import { cx } from '@/lib/classes'

export function SelectField({ label, options, error, className, ...selectProps }) {
  const selectId = useId()
  const errorId = `${selectId}-error`

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={selectId} className="text-xs font-medium text-gray-600">
        {label}
      </label>
      <div className="relative flex items-center">
        <select
          id={selectId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cx(
            'h-11 w-full appearance-none rounded-control border bg-surface pr-9 pl-3 text-sm text-gray-900 focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:bg-gray-50',
            error
              ? 'border-danger-500 focus-visible:ring-danger-50'
              : 'border-gray-200 focus:border-brand-300 focus-visible:ring-brand-100',
          )}
          {...selectProps}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 size-4 text-gray-500"
          aria-hidden="true"
        />
      </div>
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
