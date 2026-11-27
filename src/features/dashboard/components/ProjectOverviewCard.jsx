import { useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import { LineChart } from '@/components/charts'
import { Badge, Card, CardHeader, Select } from '@/components/ui'
import { cx } from '@/lib/classes'

export function ProjectOverviewCard({ options, allValue, allSeries, className }) {
  const fetcher = useFetcher()
  const [projectId, setProjectId] = useState(allValue)
  const projectSeries = fetcher.data?.projectId === projectId ? fetcher.data.series : null
  const series = projectId === allValue ? allSeries : projectSeries
  const loading = projectId !== allValue && (fetcher.state !== 'idle' || !projectSeries)

  const chooseProject = (nextProjectId) => {
    setProjectId(nextProjectId)
    if (nextProjectId !== allValue) fetcher.load(ROUTES.dashboardOverview(nextProjectId))
  }

  return (
    <Card className={className}>
      <CardHeader
        title="Project overview"
        action={
          <div className="flex items-center gap-2">
            <Select label="Project" options={options} value={projectId} onChange={chooseProject} />
            <Badge>This year</Badge>
          </div>
        }
      />
      <div aria-busy={loading} className={cx('transition-opacity', loading && 'opacity-40')}>
        <LineChart
          labels={(series ?? allSeries).labels}
          values={(series ?? allSeries).values}
          label="Completed tasks per month"
          valueLabel="Completed tasks"
        />
      </div>
    </Card>
  )
}
