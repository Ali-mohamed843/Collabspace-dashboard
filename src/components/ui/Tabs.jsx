import { cx } from '@/lib/classes'

export function Tabs({ items, value, onChange, label }) {
  return (
    <div role="tablist" aria-label={label} className="scrollbar-none flex gap-1 overflow-x-auto border-b border-gray-200">
      {items.map((item) => {
        const selected = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(item.value)}
            className={cx(
              '-mb-px shrink-0 border-b-2 px-3 pb-3 text-sm font-medium whitespace-nowrap transition-colors',
              selected
                ? 'border-brand-500 text-brand-600'
                : 'border-transparent text-gray-500 hover:text-gray-800',
            )}
          >
            {item.label}
          </button>
        )
      })}
    </div>
  )
}
