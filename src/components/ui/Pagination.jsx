import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function Pagination({ page, lastPage, total, onChange, label = 'Pages' }) {
  if (lastPage <= 1) return null

  return (
    <nav
      aria-label={label}
      className="flex items-center justify-between gap-3 border-t border-gray-100 px-4 py-3 text-sm text-gray-600"
    >
      <span>
        Page {page} of {lastPage} · {total} total
      </span>
      <div className="flex gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={page <= 1}
          onClick={() => onChange(page - 1)}
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={page >= lastPage}
          onClick={() => onChange(page + 1)}
        >
          Next
          <ChevronRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </nav>
  )
}
