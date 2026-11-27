import { Link, useNavigate } from 'react-router'
import { ClipboardList, FileText, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, ConfirmAction, IconButton } from '@/components/ui'
import { SOFT_TONES, TEXT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { pluralize } from '@/lib/format'

const COLUMNS = ['Project Name', 'Start Date', 'Deadline', 'Status', 'Files', 'Teams', 'Priority']
const ICON_TONES = ['purple', 'success', 'pink', 'brand', 'warning']
const INTERACTIVE = 'a, button, input, select, textarea, label, dialog'
const CELL = 'bg-surface px-3 py-3 first:rounded-l-control first:pl-4 last:rounded-r-control'

export function ProjectsTable({ rows, canManage, canDelete, onEdit }) {
  const navigate = useNavigate()

  const openRow = (event, projectId) => {
    if (event.target.closest(INTERACTIVE) || window.getSelection()?.toString()) return
    navigate(ROUTES.project(projectId))
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-4xl border-separate border-spacing-y-3 text-left text-sm">
        <thead>
          <tr className="text-base text-gray-900">
            {COLUMNS.map((column) => (
              <th
                key={column}
                scope="col"
                className="border-b border-gray-300 px-3 pb-3 font-medium whitespace-nowrap first:pl-4"
              >
                {column}
              </th>
            ))}
            {canManage ? (
              <th scope="col" className="border-b border-gray-300 px-3 pb-3">
                <span className="sr-only">Actions</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={row.id}
              onClick={(event) => openRow(event, row.id)}
              className="group cursor-pointer"
            >
              <th scope="row" className={cx(CELL, 'font-normal group-hover:bg-gray-50')}>
                <span className="flex items-center gap-3">
                  <span
                    className={cx(
                      'grid size-8 shrink-0 place-items-center rounded-full',
                      SOFT_TONES[ICON_TONES[index % ICON_TONES.length]],
                    )}
                  >
                    <ClipboardList className="size-4" aria-hidden="true" />
                  </span>
                  <Link
                    to={ROUTES.project(row.id)}
                    className="font-medium text-gray-900 hover:text-brand-600"
                  >
                    {row.name}
                  </Link>
                </span>
              </th>
              <td className={cx(CELL, 'whitespace-nowrap text-gray-900 group-hover:bg-gray-50')}>
                {row.startDate ?? '—'}
              </td>
              <td className={cx(CELL, 'whitespace-nowrap text-gray-900 group-hover:bg-gray-50')}>
                {row.deadline ?? '—'}
              </td>
              <td className={cx(CELL, 'group-hover:bg-gray-50', TEXT_TONES[row.status.tone])}>
                {row.status.label}
              </td>
              <td className={cx(CELL, 'whitespace-nowrap text-gray-900 group-hover:bg-gray-50')}>
                <span className="inline-flex items-center gap-2">
                  <FileText className="size-4 text-warning-500" aria-hidden="true" />
                  {pluralize(row.filesCount, 'File')}
                </span>
              </td>
              <td className={cx(CELL, 'text-gray-600 group-hover:bg-gray-50')}>
                {row.teams.length > 0 ? <AvatarStack users={row.teams} max={4} /> : '—'}
              </td>
              <td className={cx(CELL, 'group-hover:bg-gray-50', TEXT_TONES[row.priority.tone])}>
                {row.priority.label}
              </td>
              {canManage ? (
                <td className={cx(CELL, 'px-2 group-hover:bg-gray-50')}>
                  <div className="flex justify-end">
                    <IconButton
                      label={`Edit ${row.name}`}
                      icon={Pencil}
                      onClick={() => onEdit(row)}
                    />
                    {canDelete ? (
                      <ConfirmAction
                        label={`Delete ${row.name}`}
                        title="Delete project?"
                        description={`"${row.name}" and all its tasks, meetings, messages and files will be deleted. This can't be undone.`}
                        action={ROUTES.projects}
                        fields={{ intent: 'delete', projectId: row.id }}
                      />
                    ) : null}
                  </div>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
