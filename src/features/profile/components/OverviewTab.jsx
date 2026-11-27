import { FileText } from 'lucide-react'

export function OverviewTab({ overview }) {
  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <section aria-labelledby="profile-about">
        <h2 id="profile-about" className="mb-2 text-lg font-medium text-gray-900">
          About
        </h2>
        <p className="text-sm leading-6 whitespace-pre-line text-gray-700">
          {overview.about || 'Add a short bio in Settings so teammates know what you work on.'}
        </p>
      </section>
      {overview.stats.length > 0 ? (
        <section aria-labelledby="profile-year">
          <h2 id="profile-year" className="mb-3 text-lg font-medium text-gray-900">
            This Year
          </h2>
          <dl className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {overview.stats.map((stat) => (
              <div key={stat.label} className="rounded-control bg-surface p-3 shadow-card">
                <dt className="text-xs text-gray-500">{stat.label}</dt>
                <dd className="text-lg font-semibold text-gray-900">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      <section aria-labelledby="profile-activity">
        <h2 id="profile-activity" className="mb-3 text-lg font-medium text-gray-900">
          Recent Activities
        </h2>
        {overview.activities.length === 0 ? (
          <p className="text-sm text-gray-500">No activity yet.</p>
        ) : (
          <ul className="flex flex-col gap-3">
            {overview.activities.map((activity) => (
              <li key={activity.id} className="flex items-start gap-3 text-sm">
                <FileText className="mt-0.5 size-4 shrink-0 text-warning-500" aria-hidden="true" />
                <span className="flex-1 text-gray-700">{activity.text}</span>
                <span className="shrink-0 text-xs text-gray-400">{activity.when}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
