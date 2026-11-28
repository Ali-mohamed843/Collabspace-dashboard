import { Link } from 'react-router'
import { CalendarDays, ClipboardList, FileText } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge } from '@/components/ui'
import { SOFT_TONES } from '@/components/ui/tones'
import { ProjectRowActions } from '@/features/projects/components/ProjectRowActions'
import { cx } from '@/lib/classes'
import { pluralize } from '@/lib/format'

const ICON_TONES = ['purple', 'success', 'pink', 'brand', 'warning']

export function ProjectCardList({ rows, canManage, canDelete, onEdit }) {
  return (
    <ul className="mt-3 flex flex-col gap-3">
      {rows.map((row, index) => (
        <li
          key={row.id}
          className="rounded-card border border-gray-100 bg-surface p-4 shadow-card"
        >
          <div className="flex items-start gap-3">
            <span
              className={cx(
                'grid size-9 shrink-0 place-items-center rounded-full',
                SOFT_TONES[ICON_TONES[index % ICON_TONES.length]],
              )}
            >
              <ClipboardList className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <Link
                to={ROUTES.project(row.id)}
                className="block font-medium break-words text-gray-900 hover:text-brand-600"
              >
                {row.name}
              </Link>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                <Badge tone={row.status.tone}>{row.status.label}</Badge>
                <Badge tone={row.priority.tone}>{row.priority.label}</Badge>
              </div>
            </div>
            {canManage ? (
              <div className="-mt-1 -mr-2 shrink-0">
                <ProjectRowActions project={row} canDelete={canDelete} onEdit={onEdit} />
              </div>
            ) : null}
          </div>
          <dl className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
            <div>
              <dt className="text-gray-500">Start Date</dt>
              <dd className="mt-0.5 flex items-center gap-1 text-gray-900">
                <CalendarDays className="size-3.5 text-gray-400" aria-hidden="true" />
                {row.startDate ?? '—'}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Deadline</dt>
              <dd className="mt-0.5 flex items-center gap-1 text-gray-900">
                <CalendarDays className="size-3.5 text-gray-400" aria-hidden="true" />
                {row.deadline ?? '—'}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Files</dt>
              <dd className="flex items-center gap-1 text-gray-900">
                <FileText className="size-3.5 text-warning-500" aria-hidden="true" />
                {pluralize(row.filesCount, 'File')}
              </dd>
            </div>
            <div>
              <dt className="sr-only">Teams</dt>
              <dd className="text-gray-600">
                {row.teams.length > 0 ? <AvatarStack users={row.teams} max={4} /> : 'No teams'}
              </dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  )
}
