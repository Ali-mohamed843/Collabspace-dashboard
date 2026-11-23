import { Link } from 'react-router'
import { ChevronRight, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge, Button, ConfirmAction } from '@/components/ui'
import { formatFullDate } from '@/lib/format'

const dateOrDash = (value) => (value ? formatFullDate(value) : '—')

export function ProjectHeader({ project, canManage, canDelete, onEdit }) {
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
          {project.isOverdue ? <Badge tone="danger">Past deadline</Badge> : null}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <dl className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
            <div>
              <dt className="text-gray-500">Start date</dt>
              <dd className="font-medium text-gray-900">{dateOrDash(project.startDate)}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Deadline</dt>
              <dd className="font-medium text-gray-900">{dateOrDash(project.deadline)}</dd>
            </div>
            <div>
              <dt className="sr-only">Team</dt>
              <dd>
                <AvatarStack users={project.members} max={4} />
              </dd>
            </div>
          </dl>
          {canManage ? (
            <div className="flex items-center gap-1">
              <Button variant="secondary" size="sm" onClick={onEdit}>
                <Pencil className="size-3.5" aria-hidden="true" />
                Edit
              </Button>
              {canDelete ? (
                <ConfirmAction
                  label={`Delete ${project.name}`}
                  title="Delete project?"
                  description={`"${project.name}" and all its tasks, meetings, messages and files will be deleted. This can't be undone.`}
                  action={ROUTES.project(project.id)}
                  fields={{ intent: 'delete', projectId: project.id }}
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  )
}
