import { FolderKanban } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Card, CardHeader, ProgressBar, TextLink } from '@/components/ui'
import { CardEmptyText } from '@/features/dashboard/components/CardEmptyText'

export function ActiveProjectsCard({ projects }) {
  return (
    <Card>
      <CardHeader
        title="Active Projects"
        action={<TextLink to={ROUTES.projects}>View all</TextLink>}
      />
      {projects.length === 0 ? <CardEmptyText>No active projects.</CardEmptyText> : null}
      <ul className="flex flex-col gap-3">
        {projects.map((project) => (
          <li key={project.id} className="rounded-control border border-gray-100 p-3">
            <div className="mb-2 flex items-center gap-2">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                <FolderKanban className="size-4" aria-hidden="true" />
              </span>
              <p className="truncate text-sm font-medium text-gray-900">{project.name}</p>
            </div>
            <ProgressBar value={project.progress.ratio} label={`${project.name} progress`} />
            <p className="mt-1.5 text-xs text-gray-500">
              Tasks: {project.progress.completed}/{project.progress.total}
            </p>
          </li>
        ))}
      </ul>
    </Card>
  )
}
