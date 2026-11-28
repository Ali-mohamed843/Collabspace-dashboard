import { CircleCheck, Clock3, Loader } from 'lucide-react'
import { StatCard } from '@/features/dashboard/components/StatCard'

const STAT_ICONS = {
  pending: Clock3,
  'in-progress': Loader,
  completed: CircleCheck,
}

export function StatsRow({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.id} {...stat} icon={STAT_ICONS[stat.id]} />
      ))}
    </div>
  )
}
