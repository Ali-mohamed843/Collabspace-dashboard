import { Check } from 'lucide-react'
import { cx } from '@/lib/classes'

export function Checkbox({ label, className, ...inputProps }) {
  return (
    <label
      className={cx(
        'inline-flex cursor-pointer items-center gap-2 text-sm text-gray-700',
        className,
      )}
    >
      <span className="relative inline-grid size-4 shrink-0 place-items-center">
        <input
          type="checkbox"
          className="peer size-4 cursor-pointer appearance-none rounded border border-gray-300 bg-surface transition-colors checked:border-brand-500 checked:bg-brand-500 focus-visible:ring-4 focus-visible:ring-brand-100 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
          {...inputProps}
        />
        <Check
          className="pointer-events-none absolute hidden size-3 text-white peer-checked:block"
          strokeWidth={2.5}
          aria-hidden="true"
        />
      </span>
      {label}
    </label>
  )
}
