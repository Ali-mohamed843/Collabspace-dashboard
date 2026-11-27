import { useState } from 'react'
import { Link } from 'react-router'
import { ROUTES } from '@/app/routes'
import { Badge, Card, CardHeader, LiveSearchInput, ProgressBar } from '@/components/ui'
import { formatFullDate, formatPercent } from '@/lib/format'
import { filterByText } from '@/lib/text-search'

export function ProjectsHealthTable({ projects }) {
  const [query, setQuery] = useState('')
  const visible = filterByText(
    projects,
    query,
    (project) => `${project.name} ${project.status.label}`,
  )
  return (
    <Card padded={false} className="overflow-hidden">
      <div className="px-5 pt-5">
        <CardHeader
          title="Projects health"
          action={
            <LiveSearchInput
              label="Search projects"
              value={query}
              onSearch={setQuery}
              className="w-48 sm:w-64"
            />
          }
        />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-2xl text-left text-sm">
          <thead className="bg-gray-50 text-xs text-gray-500">
            <tr>
              {['Project', 'Status', 'Progress', 'Tasks', 'Deadline'].map((column) => (
                <th key={column} scope="col" className="px-5 py-3 font-medium">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {visible.map((project) => (
              <tr key={project.id}>
                <th scope="row" className="px-5 py-3 font-medium text-gray-900">
                  <Link to={ROUTES.project(project.id)} className="hover:text-brand-600">
                    {project.name}
                  </Link>
                </th>
                <td className="px-5 py-3">
                  <span className="flex flex-wrap gap-1">
                    <Badge tone={project.status.tone}>{project.status.label}</Badge>
                    {project.delayed ? <Badge tone="danger">Delayed</Badge> : null}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <span className="flex w-32 items-center gap-2">
                    <ProgressBar value={project.progress} label={`${project.name} progress`} />
                    <span className="text-xs text-gray-500">{formatPercent(project.progress)}</span>
                  </span>
                </td>
                <td className="px-5 py-3 text-gray-600">{project.tasks}</td>
                <td className="px-5 py-3 whitespace-nowrap text-gray-600">
                  {project.deadline ? formatFullDate(project.deadline) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}
