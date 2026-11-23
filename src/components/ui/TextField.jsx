import { useId } from 'react'
import { cx } from '@/lib/classes'

export function TextField({ label, icon: Icon, error, trailing, className, ref, ...inputProps }) {
  const inputId = useId()
  const errorId = `${inputId}-error`

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="text-xs font-medium text-gray-600">
        {label}
      </label>
      <div className="relative flex items-center">
        {Icon ? (
          <Icon
            className="pointer-events-none absolute left-3 size-4 text-gray-400"
            aria-hidden="true"
          />
        ) : null}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cx(
            'h-11 w-full rounded-control border bg-surface text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-600',
            Icon ? 'pl-9' : 'pl-3',
            trailing ? 'pr-11' : 'pr-3',
            error
              ? 'border-danger-500 focus-visible:ring-danger-50'
              : 'border-gray-200 focus:border-brand-300 focus-visible:ring-brand-100',
          )}
          {...inputProps}
        />
        {trailing ? <div className="absolute right-1">{trailing}</div> : null}
      </div>
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
