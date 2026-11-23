import { LineChart } from '@/components/charts'
import { Card, CardHeader, Select } from '@/components/ui'

export function WorkerActivityCard({ series, periods }) {
  return (
    <Card>
      <CardHeader
        title="Worker Activity Rate"
        action={
          <Select
            label="Period. More periods are coming soon"
            options={periods}
            value={periods[0].value}
            disabled
          />
        }
      />
      <LineChart
        labels={series.labels}
        values={series.values}
        area={false}
        label="Active working hours per month"
      />
    </Card>
  )
}
