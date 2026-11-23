import { FileText } from 'lucide-react'
import { FileActions } from '@/components/ui/FileActions'
import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatShortDate } from '@/lib/format'

export function FileList({ files }) {
  return (
    <ul className="flex flex-col divide-y divide-gray-100">
      {files.map((file) => (
        <li key={file.id} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
          <span
            className={cx(
              'grid size-9 shrink-0 place-items-center rounded-control',
              SOFT_TONES[file.tone],
            )}
          >
            <FileText className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-gray-900">{file.name}</p>
            <p className="text-xs text-gray-500">
              {file.meta ?? `By ${file.uploader} · ${formatShortDate(file.uploadedAt)}`}
            </p>
          </div>
          <FileActions file={file} canDelete={file.canDelete} />
        </li>
      ))}
    </ul>
  )
}
