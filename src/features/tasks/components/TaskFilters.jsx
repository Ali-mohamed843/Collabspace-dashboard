import { Filter } from 'lucide-react'
import { SearchInput } from '@/components/ui'

export function TaskFilters({ query, onQueryChange, activeCount, onOpenFilters, actions }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">
      <SearchInput
        label="Search tasks"
        placeholder="Search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        variant="filled"
        className="min-w-0 flex-1 sm:w-80 sm:flex-none"
      />
      <button
        type="button"
        onClick={onOpenFilters}
        aria-label={activeCount > 0 ? `Filter tasks, ${activeCount} active` : 'Filter tasks'}
        title="Filter tasks"
        className="relative grid size-10 shrink-0 place-items-center rounded-full border border-gray-200 bg-surface text-gray-900 shadow-card transition-colors hover:bg-gray-50 focus-visible:ring-4 focus-visible:ring-brand-100 focus-visible:outline-none"
      >
        <Filter className="size-4" aria-hidden="true" />
        {activeCount > 0 ? (
          <span className="absolute -top-1 -right-1 grid size-4.5 place-items-center rounded-full bg-brand-500 text-2xs font-semibold text-white">
            {activeCount}
          </span>
        ) : null}
      </button>
      {actions ? <div className="ml-auto">{actions}</div> : null}
    </div>
  )
}
