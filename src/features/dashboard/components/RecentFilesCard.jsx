import { ROUTES } from '@/app/routes'
import { Card, CardHeader, FileList, TextLink } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'

export function RecentFilesCard({ files }) {
  return (
    <Card className="flex max-h-96 flex-col xl:h-0 xl:max-h-none xl:min-h-full">
      <CardHeader
        title="Recent Files"
        action={<TextLink to={ROUTES.dashboardFiles}>View all</TextLink>}
      />
      {files.length === 0 ? (
        <CardEmptyText>No files yet.</CardEmptyText>
      ) : (
        <div className="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
          <FileList files={files} />
        </div>
      )}
    </Card>
  )
}
