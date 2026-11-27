import { useState } from 'react'
import { Link } from 'react-router'
import { ChevronDown } from 'lucide-react'
import { ROUTES } from '@/app/routes'
import { Badge, Card, CardHeader, LiveSearchInput } from '@/components/ui'
import { TEXT_TONES, TINT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatPercent } from '@/lib/format'
import { filterByText } from '@/lib/text-search'

const ATTENTION = new Set(['at-risk', 'overdue'])
const COLUMNS = 'grid grid-cols-health items-center gap-4'

function SummaryCard({ group, selected, onSelect }) {
  const highlight = ATTENTION.has(group.id) && group.count > 0
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onSelect}
      className={cx(
        'rounded-control px-4 py-3 text-left transition-colors focus-visible:ring-4 focus-visible:ring-brand-100 focus-visible:outline-none',
        highlight ? TINT_TONES[group.tone] : 'bg-gray-50 hover:bg-gray-100',
        selected && 'ring-2 ring-brand-500',
      )}
    >
      <span className={cx('block text-sm', highlight ? TEXT_TONES[group.tone] : 'text-gray-600')}>
        {group.label}
      </span>
      <span
        className={cx(
          'block text-2xl font-semibold',
          highlight ? TEXT_TONES[group.tone] : 'text-gray-900',
        )}
      >
        {group.count}
      </span>
    </button>
  )
}

function ProgressVsTime({ project }) {
  const label = [
    `${formatPercent(project.progress)} done`,
    project.timeUsed !== null ? `${formatPercent(project.timeUsed)} of time used` : null,
  ]
    .filter(Boolean)
    .join(' · ')

  return (
    <div className="flex items-center gap-3" title={label}>
      <div className="relative h-1.5 flex-1 rounded-full bg-gray-100">
        <div
          className="h-full origin-left animate-chart-grow-x rounded-full bg-brand-500"
          style={{ width: `${project.progress * 100}%` }}
        />
        {project.timeUsed !== null && project.health.group !== 'completed' ? (
          <span
            aria-hidden="true"
            className="absolute -top-1 h-3.5 w-0.5 -translate-x-1/2 rounded-full bg-gray-900"
            style={{ left: `${project.timeUsed * 100}%` }}
          />
        ) : null}
      </div>
      <span className="w-10 text-right text-xs text-gray-600">
        {formatPercent(project.progress)}
      </span>
      <span className="sr-only">{label}</span>
    </div>
  )
}

function ProjectRow({ project }) {
  const urgent = ATTENTION.has(project.health.group)
  return (
    <li className={cx(COLUMNS, 'px-5 py-3 text-sm')}>
      <Link
        to={ROUTES.project(project.id)}
        className="truncate font-medium text-gray-900 hover:text-brand-600"
      >
        {project.name}
      </Link>
      <span>
        <Badge tone={project.health.tone}>{project.health.label}</Badge>
      </span>
      <ProgressVsTime project={project} />
      <span className="text-gray-600">{project.tasks}</span>
      <span
        className={cx(
          'whitespace-nowrap',
          urgent ? TEXT_TONES[project.health.tone] : 'text-gray-600',
        )}
        title={project.deadlineTitle}
      >
        {project.deadlineText}
      </span>
    </li>
  )
}

export function ProjectsHealthList({ projects, summary }) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('all')
  const [showCompleted, setShowCompleted] = useState(false)
  const visible = filterByText(
    group === 'all' ? projects : projects.filter((project) => project.health.group === group),
    query,
    (project) => `${project.name} ${project.health.label}`,
  )
  const active = visible.filter((project) => project.health.group !== 'completed')
  const completed = visible.filter((project) => project.health.group === 'completed')
  const completedOpen = showCompleted || group === 'completed'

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
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {summary.map((item) => (
            <SummaryCard
              key={item.id}
              group={item}
              selected={group === item.id}
              onSelect={() => setGroup((current) => (current === item.id ? 'all' : item.id))}
            />
          ))}
        </div>
        <p className="mt-3 mb-4 text-xs text-gray-500">
          The black tick shows how much of the project's time has passed. At risk means the work
          done is more than 15 points behind it.
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="px-5 py-8 text-center text-sm text-gray-500">No projects match.</p>
      ) : (
        <div className="overflow-x-auto">
          <div className="min-w-2xl">
            <div className={cx(COLUMNS, 'bg-gray-50 px-5 py-3 text-xs font-medium text-gray-500')}>
              <span>Project</span>
              <span>Health</span>
              <span>Progress vs time used</span>
              <span>Tasks</span>
              <span>Deadline</span>
            </div>
            {active.length > 0 ? (
              <ul className="divide-y divide-gray-100">
                {active.map((project) => (
                  <ProjectRow key={project.id} project={project} />
                ))}
              </ul>
            ) : null}
            {completed.length > 0 ? (
              <div className="border-t border-gray-100">
                <button
                  type="button"
                  aria-expanded={completedOpen}
                  onClick={() => setShowCompleted((current) => !current)}
                  className="flex w-full items-center gap-2 px-5 py-3 text-left text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  <ChevronDown
                    className={cx('size-4 transition-transform', !completedOpen && '-rotate-90')}
                    aria-hidden="true"
                  />
                  Completed ({completed.length})
                </button>
                {completedOpen ? (
                  <ul className="divide-y divide-gray-100 border-t border-gray-100">
                    {completed.map((project) => (
                      <ProjectRow key={project.id} project={project} />
                    ))}
                  </ul>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      )}
    </Card>
  )
}
