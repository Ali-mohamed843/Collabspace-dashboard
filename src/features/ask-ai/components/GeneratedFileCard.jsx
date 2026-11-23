import { ExternalLink, FileText } from 'lucide-react'

export function GeneratedFileCard({ file }) {
  return (
    <div className="flex items-center gap-3 rounded-card bg-brand-500 px-4 py-3 text-white">
      <FileText className="size-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold">{file.name}</p>
        <p className="text-xs text-brand-100">{file.description}</p>
      </div>
      <button
        type="button"
        disabled
        aria-label={`Opening ${file.name} is coming soon`}
        title="Opening generated files is coming soon"
        className="grid size-8 place-items-center rounded-control bg-white/15 disabled:cursor-not-allowed"
      >
        <ExternalLink className="size-4" aria-hidden="true" />
      </button>
    </div>
  )
}
