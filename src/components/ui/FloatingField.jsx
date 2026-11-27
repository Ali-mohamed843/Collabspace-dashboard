import { useId } from 'react'
import { cx } from '@/lib/classes'

export const FLOATING_CONTROL =
  'w-full bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none disabled:cursor-not-allowed'

export function FloatingField({ label, required = false, error, className, children }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={cx('flex flex-col gap-1', className)}>
      <div
        className={cx(
          'relative flex items-center gap-2 rounded-control border bg-surface px-3 focus-within:ring-4',
          error
            ? 'border-danger-500 focus-within:ring-danger-50'
            : 'border-gray-200 focus-within:border-brand-300 focus-within:ring-brand-100',
        )}
      >
        <label
          htmlFor={id}
          className="absolute -top-2 left-3 bg-surface px-1 text-2xs font-medium text-gray-500"
        >
          {label}
          {required ? (
            <span className="ml-0.5 text-danger-500" aria-hidden="true">
              *
            </span>
          ) : null}
        </label>
        {children({
          id,
          'aria-required': required || undefined,
          'aria-invalid': error ? true : undefined,
          'aria-describedby': error ? errorId : undefined,
        })}
      </div>
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
