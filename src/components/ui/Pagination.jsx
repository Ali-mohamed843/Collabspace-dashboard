import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { cx } from '@/lib/classes'
import { getPageList } from '@/lib/pagination'

export function Pagination({ page, lastPage, total, onChange, label = 'Pages' }) {
  if (lastPage <= 1) return null

  const pages = getPageList(page, lastPage)

  return (
    <nav
      aria-label={label}
      className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 text-sm text-gray-600"
    >
      <span>
        Page {page} of {lastPage} · {total} total
      </span>
      <div className="flex items-center gap-1">
        <Button
          variant="secondary"
          size="sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          <span className="hidden sm:inline">Previous</span>
        </Button>
        <ol className="hidden items-center gap-1 sm:flex">
          {pages.map((item) =>
            typeof item === 'number' ? (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => onChange(item)}
                  aria-label={`Page ${item}`}
                  aria-current={item === page ? 'page' : undefined}
                  className={cx(
                    'grid h-8 min-w-8 place-items-center rounded-control px-2 text-xs font-medium transition-colors',
                    item === page
                      ? 'bg-brand-500 text-white'
                      : 'border border-gray-200 bg-surface text-gray-700 hover:bg-gray-50',
                  )}
                >
                  {item}
                </button>
              </li>
            ) : (
              <li key={item} aria-hidden="true" className="px-1 text-gray-400">
                …
              </li>
            ),
          )}
        </ol>
        <Button
          variant="secondary"
          size="sm"
          disabled={page >= lastPage}
          onClick={() => onChange(page + 1)}
          aria-label="Next page"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}
