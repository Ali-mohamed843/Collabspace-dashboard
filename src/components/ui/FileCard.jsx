import { FileText } from 'lucide-react'
import { FileActions } from '@/components/ui/FileActions'
import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

export function FileCard({ file }) {
  return (
    <article className="flex items-center gap-3 rounded-control border border-gray-100 bg-surface p-3 shadow-card">
      <span
        className={cx(
          'grid size-10 shrink-0 place-items-center rounded-control',
          SOFT_TONES[file.tone],
        )}
      >
        <FileText className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-medium text-gray-900">{file.name}</h3>
        <p className="text-xs text-gray-500">
          {file.meta ?? `By ${file.uploader} · ${formatShortDate(file.uploadedAt)}`}
        </p>
      </div>
      <FileActions file={file} canDelete={file.canDelete} />
    </article>
  )
}
