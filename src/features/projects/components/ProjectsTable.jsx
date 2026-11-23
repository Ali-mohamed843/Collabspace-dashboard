import { Link } from 'react-router'
import { Paperclip } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { AvatarStack, Badge } from '@/components/ui'
import { formatFullDate, pluralize } from '@/lib/format'

const COLUMNS = ['Project Name', 'Start Date', 'Deadline', 'Status', 'Files', 'Team', 'Priority']

export function ProjectsTable({ rows }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-3xl text-left text-sm">
        <thead className="bg-gray-50 text-xs font-medium text-gray-500">
          <tr>
            {COLUMNS.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-medium whitespace-nowrap">
                {column}
              </th>
            ))}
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
                {formatFullDate(row.startDate)}
              </td>
              <td className="px-4 py-3 whitespace-nowrap text-gray-600">
                {formatFullDate(row.deadline)}
              </td>
              <td className="px-4 py-3">
                <Badge tone={row.status.tone}>{row.status.label}</Badge>
              </td>
              <td className="px-4 py-3 text-gray-600">
                <span className="inline-flex items-center gap-1">
                  <Paperclip className="size-3.5" aria-hidden="true" />
                  {pluralize(row.filesCount, 'file')}
                </span>
              </td>
              <td className="px-4 py-3">
                <AvatarStack users={row.members} />
              </td>
              <td className="px-4 py-3">
                <Badge tone={row.priority.tone}>{row.priority.label}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
