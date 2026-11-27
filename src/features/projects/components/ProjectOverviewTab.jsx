import { useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import { CalendarDays, CalendarClock, CircleAlert, ListChecks, Activity } from 'lucide-react'
import { Gauge, LineChart } from '@/components/charts'
import { Card, CardHeader, MemberList, Select } from '@/components/ui'
import { SOLID_TONES } from '@/components/ui/tones'
import { DetailItem } from '@/features/projects/components/DetailItem'
import { cx } from '@/lib/classes'
import { formatPrecisePercent, formatShortDate } from '@/lib/format'

const dateOrDash = (value) => (value ? formatShortDate(value) : '—')
const TITLE = 'text-xl font-normal text-gray-900'

export function ProjectOverviewTab({ project }) {
  const { progress } = project
  const yearOptions = project.chartYears.map((year) => ({ value: year, label: year }))
  const [year, setYear] = useState(project.chartYear)
  const chartFetcher = useFetcher()
  const fetched = chartFetcher.data?.year === year ? chartFetcher.data : null
  const showingOwnYear = year === project.chartYear
  const loading = !showingOwnYear && (chartFetcher.state !== 'idle' || !fetched)
  const series = showingOwnYear ? project.chart : (fetched?.series ?? project.chart)
  const noData = !showingOwnYear && fetched && !fetched.matched

  const chooseYear = (nextYear) => {
    setYear(nextYear)
    if (nextYear !== project.chartYear) chartFetcher.load(ROUTES.projectChart(project.id, nextYear))
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="flex flex-col gap-4 lg:col-span-2">
        <Card className="py-4">
          <h2 className={cx(TITLE, 'mb-2')}>Description</h2>
          <p className="text-base leading-7 whitespace-pre-line text-gray-600">
            {project.description || 'No description yet.'}
          </p>
        </Card>
        <Card className="flex-1">
          <header className="mb-4 flex items-center justify-between gap-3">
            <h2 className={TITLE}>Project overview</h2>
            <Select
              label="Year"
              options={yearOptions}
              value={year}
              onChange={chooseYear}
              className="[&_select]:border-transparent [&_select]:bg-transparent"
            />
          </header>
          {noData ? (
            <p className="grid h-48 place-items-center text-sm text-gray-500">
              No chart data for {year}.
            </p>
          ) : (
            <div aria-busy={loading} className={cx('transition-opacity', loading && 'opacity-40')}>
              <LineChart
                key={year}
                labels={series.labels}
                values={series.values}
                label={`${project.name} completed tasks per month in ${year}`}
                valueLabel="Completed tasks"
                height={140}
              />
            </div>
          )}
        </Card>
      </div>

      <Card className="flex flex-col items-center text-center">
        <CardHeader title="Project Progress" className="self-stretch" />
        <div className="flex flex-1 flex-col items-center justify-center py-4">
          <Gauge
            value={progress.ratio}
            radius={72}
            strokeWidth={14}
            tone="dark"
            needle
            needleTone="dark"
            label={`${project.name} progress ${formatPrecisePercent(progress.ratio)}`}
            className="w-52"
          />
          <p className="mt-8 text-lg font-semibold text-gray-900">
            {formatPrecisePercent(progress.ratio)}
          </p>
          <p className="text-xs text-gray-600">Project Completed</p>
          <p className="mt-2 text-xs text-gray-500">
            Tasks completed: {progress.completed}/{progress.total}
          </p>
        </div>
        <dl className="grid w-full grid-cols-2 gap-x-3 gap-y-4 text-left sm:grid-cols-4">
          {project.statusBreakdown.map((item) => (
            <div key={item.label} className="flex flex-col-reverse gap-1">
              <dt className="flex items-center gap-1.5 text-xs whitespace-nowrap text-gray-600">
                <span
                  className={cx('size-2 shrink-0 rounded-full', SOLID_TONES[item.tone])}
                  aria-hidden="true"
                />
                {item.label}
              </dt>
              <dd className="text-base font-semibold text-gray-900">
                {item.value}
                <span className="font-normal text-gray-400">/{progress.total}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Card>

      <Card className="self-start lg:col-span-2">
        <CardHeader title="Product Details" />
        <dl className="grid gap-5 sm:grid-cols-3">
          <DetailItem
            icon={CalendarDays}
            tone="pink"
            label="Start Date"
            value={dateOrDash(project.startDate)}
          />
          <DetailItem
            icon={CalendarClock}
            tone="warning"
            label="Deadline"
            value={dateOrDash(project.deadline)}
          />
          <DetailItem icon={Activity} tone="brand" label="Status" value={project.status.label} />
          <DetailItem
            icon={CircleAlert}
            tone="danger"
            label="Priority"
            value={project.priority.label}
          />
          <DetailItem icon={ListChecks} tone="neutral" label="Total tasks" value={progress.total} />
        </dl>
      </Card>

      <Card className="flex max-h-80 flex-col self-start">
        <CardHeader title="Team Members" />
        {project.members.length > 0 ? (
          <div className="-mr-2 min-h-0 flex-1 overflow-y-auto pr-2">
            <MemberList members={project.members} />
          </div>
        ) : (
          <p className="text-sm text-gray-500">No members yet.</p>
        )}
      </Card>
    </div>
  )
}
