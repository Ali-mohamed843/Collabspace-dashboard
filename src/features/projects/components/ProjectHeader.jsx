import { Link } from 'react-router'
import { ChevronRight, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Badge, Button, Card, ConfirmAction, ProgressBar } from '@/components/ui'
import { formatPercent, formatPrecisePercent, formatShortDate } from '@/lib/format'

const dateOrDash = (value) => (value ? formatShortDate(value) : '—')

export function ProjectHeader({ project, canManage, canDelete, onEdit }) {
  return (
    <header className="mb-4 flex flex-wrap items-end justify-between gap-4">
      <div className="w-full min-w-0 sm:w-auto">
        <nav aria-label="Breadcrumb" className="mb-3 flex min-w-0 items-center gap-1 text-sm text-gray-500">
          <Link to={ROUTES.projects} className="hover:text-gray-800">
            Projects
          </Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span aria-current="page" className="truncate text-gray-900">
            {project.name}
          </span>
        </nav>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl font-semibold break-words text-gray-900 sm:text-3xl">{project.name}</h1>
          <Badge tone="success">{formatPrecisePercent(project.progress.ratio)} Completed</Badge>
          {project.isOverdue ? <Badge tone="danger">Past deadline</Badge> : null}
        </div>
      </div>
      <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row-reverse sm:items-center">
        <Card as="div" padded={false} className="w-full p-3 sm:w-72">
          <p className="text-sm text-gray-900">Due Date</p>
          <ProgressBar
            value={project.timeElapsed}
            label={`${formatPercent(project.timeElapsed)} of the project time used`}
            className="my-2"
          />
          <dl className="flex justify-between gap-4 text-xs text-gray-900">
            <div className="flex gap-1">
              <dt className="text-gray-500">Start Date:</dt>
              <dd>{dateOrDash(project.startDate)}</dd>
            </div>
            <div className="flex gap-1">
              <dt className="text-gray-500">Deadline:</dt>
              <dd>{dateOrDash(project.deadline)}</dd>
            </div>
          </dl>
        </Card>
        {canManage ? (
          <div className="flex items-center justify-end gap-1">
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
    </header>
  )
}
