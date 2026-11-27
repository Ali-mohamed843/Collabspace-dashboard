import { ChevronDown } from 'lucide-react'
import { cx } from '@/lib/classes'

const SIZES = {
  sm: 'h-8 rounded-control border-gray-200 text-xs font-medium',
  md: 'h-11 rounded-control border-gray-200 text-sm',
  pill: 'h-10 rounded-full border-gray-500 bg-transparent px-4 text-xs font-medium text-gray-900',
}

export function Select({ label, options, value, onChange, disabled, size = 'sm', className }) {
  return (
    <label className={cx('relative inline-flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        disabled={disabled}
        onChange={(event) => onChange?.(event.target.value)}
        className={cx(
          'w-full appearance-none border bg-surface pr-8 pl-3 text-gray-700 hover:bg-gray-50 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100 disabled:cursor-not-allowed disabled:bg-gray-50',
          SIZES[size],
        )}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        className="pointer-events-none absolute right-2.5 size-3.5 text-gray-500"
        aria-hidden="true"
      />
    </label>
  )
}
