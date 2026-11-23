import { useId } from 'react'
import { cx } from '@/lib/classes'

export function Textarea({ label, error, className, rows = 3, ...textareaProps }) {
  const textareaId = useId()
  const errorId = `${textareaId}-error`

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={textareaId} className="text-xs font-medium text-gray-600">
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cx(
          'w-full resize-y rounded-control border bg-surface px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:resize-none disabled:bg-gray-50',
          error
            ? 'border-danger-500 focus-visible:ring-danger-50'
            : 'border-gray-200 focus:border-brand-300 focus-visible:ring-brand-100',
        )}
        {...textareaProps}
      />
      {error ? (
        <p id={errorId} className="text-xs text-danger-700">
          {error}
        </p>
      ) : null}
    </div>
  )
}
