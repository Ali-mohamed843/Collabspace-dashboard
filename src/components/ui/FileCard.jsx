import { FileText } from 'lucide-react'
import { FileActions } from '@/components/ui/FileActions'
import { formatShortDate } from '@/lib/format'

const detailsOf = (file) =>
  [file.size, file.uploadedAt ? formatShortDate(file.uploadedAt) : null].filter(Boolean).join(' • ')

export function FileCard({ file }) {
  return (
    <article className="flex items-center gap-3 rounded-card border border-gray-300 bg-surface px-4 py-3.5">
      <span className="grid size-11 shrink-0 place-items-center rounded-control bg-danger-50 text-danger-500">
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium text-gray-900">{file.name}</h3>
        {file.meta ? (
          <p className="text-xs text-gray-600">{file.meta}</p>
        ) : (
          <>
            <p className="truncate text-xs text-gray-700">By {file.uploader}</p>
            <p className="text-xs text-gray-500">{detailsOf(file)}</p>
          </>
        )}
      </div>
      <FileActions file={file} canDelete={file.canDelete} />
    </article>
  )
}
