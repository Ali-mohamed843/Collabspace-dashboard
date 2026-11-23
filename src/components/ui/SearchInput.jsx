import { Search } from 'lucide-react'
import { cx } from '@/lib/classes'

export function SearchInput({ label, className, ...props }) {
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
        className="h-10 w-full rounded-control border border-gray-200 bg-surface pr-3 pl-9 text-sm text-gray-900 placeholder:text-gray-400 focus:border-brand-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-100"
        {...props}
      />
    </label>
  )
}
