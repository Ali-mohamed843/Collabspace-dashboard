import { FileX } from 'lucide-react'
import { Card, EmptyState, FileCard } from '@/components/ui'

export function FilesTab({ files }) {
  if (files.length === 0) {
    return (
      <Card>
        <EmptyState icon={FileX} title="No files yet" className="py-8" />
      </Card>
    )
  }

  return (
    <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {files.map((file) => (
        <li key={file.id}>
          <FileCard file={file} />
        </li>
      ))}
    </ul>
  )
}
