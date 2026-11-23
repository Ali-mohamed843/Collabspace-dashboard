import { FileX } from 'lucide-react'
import { Card, EmptyState, FileList } from '@/components/ui'

export function ProjectFilesTab({ files }) {
  return (
    <Card className="max-w-2xl">
      {files.length > 0 ? (
        <FileList files={files} />
      ) : (
        <EmptyState icon={FileX} title="No files yet" className="py-8" />
      )}
    </Card>
  )
}
