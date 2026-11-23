import { BarChart } from '@/components/charts'
import { Card, CardHeader } from '@/components/ui'

export function OnTimeCard({ bars }) {
  return (
    <Card>
      <CardHeader title="Task Completion Time vs Deadline" />
      <p className="-mt-3 mb-3 text-xs text-gray-500">
        Tasks finished on or before their deadline (%)
      </p>
      <BarChart items={bars} label="Percentage of tasks finished on time per month" />
    </Card>
  )
}
