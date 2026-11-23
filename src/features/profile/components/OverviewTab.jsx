import { Activity } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui'

export function OverviewTab({ overview }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader title="About" />
        <p className="text-sm leading-6 text-gray-600">{overview.about}</p>
      </Card>
      <Card>
        <CardHeader title="Recent Activities" />
        <ul className="flex flex-col gap-3">
          {overview.activities.map((activity) => (
            <li key={activity.id} className="flex items-start gap-3 text-sm">
              <Activity className="mt-0.5 size-4 shrink-0 text-warning-500" aria-hidden="true" />
              <span className="flex-1 text-gray-700">{activity.text}</span>
              <span className="shrink-0 text-xs text-gray-400">{activity.when}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
