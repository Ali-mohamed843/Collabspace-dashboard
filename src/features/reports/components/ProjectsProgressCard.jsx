import { useEffect, useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import { LineChart } from '@/components/charts'
import { Select } from '@/components/ui'
import { ChartCard } from '@/features/reports/components/ChartCard'
import { cx } from '@/lib/classes'

export function ProjectsProgressCard({ options }) {
  const [projectId, setProjectId] = useState(options[0]?.value ?? '')
  const fetcher = useFetcher()
  const load = fetcher.load
  const series = fetcher.data?.projectId === projectId ? fetcher.data.series : null

  useEffect(() => {
    if (projectId) load(ROUTES.reportsProgress(projectId))
  }, [projectId, load])

  return (
    <ChartCard
      title="Project Progress"
      description="Progress (%) at the end of each month"
      action={
        options.length > 0 ? (
          <Select label="Project" options={options} value={projectId} onChange={setProjectId} />
        ) : null
      }
    >
      {series ? (
        <div className={cx('transition-opacity', fetcher.state !== 'idle' && 'opacity-40')}>
          <LineChart
            labels={series.labels}
            values={series.values}
            tone="success"
            label="Project progress percentage per month"
            valueLabel="Progress (%)"
          />
        </div>
      ) : (
        <p className="py-16 text-center text-sm text-gray-500">
          {options.length === 0 ? 'No projects yet.' : 'Loading…'}
        </p>
      )}
    </ChartCard>
  )
}
