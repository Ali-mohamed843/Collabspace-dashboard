import { useState } from 'react'
import { LineChart } from '@/components/charts'
import { Badge, Card, CardHeader, Select } from '@/components/ui'

export function ProjectOverviewCard({ options, defaultFilter, getSeries, className }) {
  const [projectId, setProjectId] = useState(defaultFilter)
  const series = getSeries(projectId)

  return (
    <Card className={className}>
      <CardHeader
        title="Project overview"
        action={
          <div className="flex items-center gap-2">
            <Select label="Project" options={options} value={projectId} onChange={setProjectId} />
            <Badge>This year</Badge>
          </div>
        }
      />
      <LineChart labels={series.labels} values={series.values} label="Completed tasks per month" />
    </Card>
  )
}
