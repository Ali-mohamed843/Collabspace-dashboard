import { useId } from 'react'
import { cx } from '@/lib/classes'

export function Textarea({ label, className, rows = 3, ...textareaProps }) {
  const textareaId = useId()

  return (
    <div className={cx('flex flex-col gap-1.5', className)}>
      <label htmlFor={textareaId} className="text-xs font-medium text-gray-600">
        {label}
      </label>
      <textarea
        id={textareaId}
        rows={rows}
        className="w-full resize-y rounded-control border border-gray-200 bg-surface px-3 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100 disabled:cursor-not-allowed disabled:resize-none disabled:bg-gray-50"
        {...textareaProps}
      />
    </div>
  )
}
