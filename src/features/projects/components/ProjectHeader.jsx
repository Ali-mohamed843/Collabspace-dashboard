import { Link } from 'react-router'
import { ChevronRight } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge } from '@/components/ui'
import { formatFullDate } from '@/lib/format'

export function ProjectHeader({ project }) {
  return (
    <header className="mb-6">
      <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1 text-xs text-gray-500">
        <Link to={ROUTES.projects} className="hover:text-gray-800">
          Projects
        </Link>
        <ChevronRight className="size-3.5" aria-hidden="true" />
        <span aria-current="page" className="text-gray-800">
          {project.name}
        </span>
      </nav>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold text-gray-900">{project.name}</h1>
          <Badge tone={project.status.tone}>{project.status.label}</Badge>
          <Badge tone={project.priority.tone}>{project.priority.label} priority</Badge>
        </div>
        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <div>
            <dt className="text-gray-500">Start date</dt>
            <dd className="font-medium text-gray-900">{formatFullDate(project.startDate)}</dd>
          </div>
          <div>
            <dt className="text-gray-500">Deadline</dt>
            <dd className="font-medium text-gray-900">{formatFullDate(project.deadline)}</dd>
          </div>
          <div>
            <dt className="sr-only">Team</dt>
            <dd>
              <AvatarStack users={project.members} max={4} />
            </dd>
          </div>
        </dl>
      </div>
    </header>
  )
}
