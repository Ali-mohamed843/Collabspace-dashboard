import { Card, CardHeader, FileList } from '@/components/ui'

export function RecentFilesCard({ files }) {
  return (
    <Card>
      <CardHeader title="Recent Files" />
      <FileList files={files} />
    </Card>
  )
}
