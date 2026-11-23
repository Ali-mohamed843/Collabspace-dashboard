import { Card, CardHeader, FileList } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'

export function RecentFilesCard({ files }) {
  return (
    <Card>
      <CardHeader title="Recent Files" />
      {files.length === 0 ? (
        <CardEmptyText>No files yet.</CardEmptyText>
      ) : (
        <FileList files={files} />
      )}
    </Card>
  )
}
