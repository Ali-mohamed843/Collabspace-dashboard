import { useState } from 'react'
import { LineChart } from '@/components/charts'
import { Card, CardHeader, Select } from '@/components/ui'

export function ProjectsProgressCard({ options, defaultFilter, getSeries }) {
  const [projectId, setProjectId] = useState(defaultFilter)
  const series = getSeries(projectId)

  return (
    <Card>
      <CardHeader
        title="Projects Progress"
        action={
          <Select label="Project" options={options} value={projectId} onChange={setProjectId} />
        }
      />
      <LineChart
        labels={series.labels}
        values={series.values}
        tone="success"
        label="Project progress percentage per month"
      />
    </Card>
  )
}
