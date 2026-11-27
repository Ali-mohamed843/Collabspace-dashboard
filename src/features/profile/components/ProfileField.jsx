import { useId } from 'react'
import { cx } from '@/lib/classes'

export const PROFILE_INPUT =
  'h-full min-w-0 flex-1 bg-transparent text-sm text-gray-700 placeholder:text-gray-400 focus:outline-none read-only:cursor-default'

export function ProfileField({ label, icon: Icon, error, className, children }) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className={cx('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-xs font-semibold text-gray-900">
        {label}
      </label>
      <div
        className={cx(
          'flex h-10 items-center gap-2.5 rounded-full border bg-surface px-3.5 transition-colors focus-within:ring-4',
          error
            ? 'border-danger-500 focus-within:ring-danger-50'
            : 'border-gray-300 focus-within:border-brand-500 focus-within:ring-brand-100',
        )}
      >
        {Icon ? <Icon className="size-4 shrink-0 text-gray-700" aria-hidden="true" /> : null}
        {children({
          id,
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
