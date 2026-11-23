import { Activity } from 'lucide-react'
import { Card, CardHeader } from '@/components/ui'

export function OverviewTab({ overview }) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader title="About" />
          <p className="text-sm leading-6 whitespace-pre-line text-gray-600">
            {overview.about || 'Add a short bio in Settings so teammates know what you work on.'}
          </p>
        </Card>
        {overview.stats.length > 0 ? (
          <Card>
            <CardHeader title="This year" />
            <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {overview.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs text-gray-500">{stat.label}</dt>
                  <dd className="text-lg font-semibold text-gray-900">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Card>
        ) : null}
      </div>
      <Card>
        <CardHeader title="Recent Activities" />
        {overview.activities.length === 0 ? (
          <p className="text-sm text-gray-500">No activity yet.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {overview.activities.map((activity) => (
              <li key={activity.id} className="flex items-start gap-3 text-sm">
                <Activity className="mt-0.5 size-4 shrink-0 text-warning-500" aria-hidden="true" />
                <span className="flex-1 text-gray-700">{activity.text}</span>
                <span className="shrink-0 text-xs text-gray-400">{activity.when}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
