import { Link } from 'react-router'
import { Paperclip, Pencil } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Badge, ConfirmAction, IconButton, ProgressBar } from '@/components/ui'
import { formatFullDate, formatPercent, pluralize } from '@/lib/format'

const COLUMNS = [
  'Project Name',
  'Start Date',
  'Deadline',
  'Status',
  'Progress',
  'Files',
  'Teams',
  'Priority',
]

const dateOrDash = (value) => (value ? formatFullDate(value) : '—')

export function ProjectsTable({ rows, canManage, canDelete, onEdit }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-4xl text-left text-sm">
        <thead className="bg-gray-50 text-xs font-medium text-gray-500">
          <tr>
            {COLUMNS.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">
                {column}
              </th>
            ))}
            {canManage ? (
              <th scope="col" className="px-4 py-3">
                <span className="sr-only">Actions</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((row) => (
            <tr key={row.id} className="transition-colors hover:bg-gray-50">
              <th scope="row" className="px-4 py-3 font-medium text-gray-900">
                <Link to={ROUTES.project(row.id)} className="hover:text-brand-600">
                  {row.name}
                </Link>
              </th>
              <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                {dateOrDash(row.startDate)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                {dateOrDash(row.deadline)}
              </td>
              <td className="px-4 py-3">
                <Badge tone={row.status.tone}>{row.status.label}</Badge>
              </td>
              <td className="px-4 py-3">
                <div className="flex w-28 items-center gap-2">
                  <ProgressBar value={row.progress} label={`${row.name} progress`} />
                  <span className="text-xs text-gray-500">{formatPercent(row.progress)}</span>
                </div>
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                <span className="inline-flex items-center gap-1">
                  <Paperclip className="size-3.5" aria-hidden="true" />
                  {pluralize(row.filesCount, 'file')}
                </span>
              </td>
              <td className="max-w-48 px-4 py-3 text-xs text-gray-600">
                {row.teams.length > 0 ? row.teams.map((team) => team.name).join(', ') : '—'}
              </td>
              <td className="px-4 py-3">
                <Badge tone={row.priority.tone}>{row.priority.label}</Badge>
              </td>
              {canManage ? (
                <td className="px-2 py-3">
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
