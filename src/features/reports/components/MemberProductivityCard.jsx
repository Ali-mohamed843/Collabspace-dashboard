import { useEffect, useState } from 'react'
import { useFetcher } from 'react-router'
import { ROUTES } from '@/app/routes'
import { Avatar, Select } from '@/components/ui'
import { ChartCard } from '@/features/reports/components/ChartCard'
import { formatPercent } from '@/lib/format'

export function MemberProductivityCard({ members }) {
  const [userId, setUserId] = useState(members[0]?.value ?? '')
  const fetcher = useFetcher()
  const load = fetcher.load
  const card = fetcher.data?.userId === userId ? fetcher.data.card : null

  useEffect(() => {
    if (userId) load(ROUTES.reportsMember(userId))
  }, [userId, load])

  return (
    <ChartCard
      title="Member productivity"
      action={<Select label="Team member" options={members} value={userId} onChange={setUserId} />}
    >
      {card?.user ? (
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Avatar user={card.user} size="md" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-gray-900">{card.user.name}</p>
              <p className="truncate text-xs text-gray-500">{card.jobTitle}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-semibold text-gray-900">{formatPercent(card.score)}</p>
              <p className="text-xs text-gray-500">{card.level}</p>
            </div>
          </div>
          <dl className="grid grid-cols-3 gap-3">
            {card.stats.map((stat) => (
              <div key={stat.label} className="rounded-control bg-gray-50 p-2.5">
                <dt className="text-2xs text-gray-500">{stat.label}</dt>
                <dd className="text-sm font-semibold text-gray-900">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <p className="py-10 text-center text-sm text-gray-500">
          {fetcher.state === 'idle' && fetcher.data?.userId === userId
            ? 'No data for this member.'
            : 'Loading…'}
        </p>
      )}
    </ChartCard>
  )
}
