import { Search } from 'lucide-react'
import { cx } from '@/lib/classes'

const VARIANTS = {
  outline: 'h-10 rounded-control border border-gray-200 bg-surface focus:border-brand-300',
  pill: 'h-10 rounded-full border border-transparent bg-surface focus:border-brand-300',
  filled: 'h-10 rounded-full border border-transparent bg-field focus:border-brand-300',
}

export function SearchInput({ label, variant = 'outline', className, ...props }) {
  return (
    <label className={cx('relative flex items-center', className)}>
      <span className="sr-only">{label}</span>
      <Search
        className="pointer-events-none absolute left-3 size-4 text-gray-400"
        aria-hidden="true"
      />
      <input
        type="search"
        placeholder={label}
        className={cx(
          'w-full pr-3 pl-9 text-sm text-gray-900 placeholder:text-gray-500 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100',
          VARIANTS[variant],
        )}
        {...props}
      />
    </label>
  )
}
