import { TrendingDown, TrendingUp } from 'lucide-react'
import { Card } from '@/components/ui'
import { cx } from '@/lib/classes'
import { formatPercent } from '@/lib/format'

export function RateCard({ label, ratio, trend }) {
  const TrendIcon = trend.tone === 'danger' ? TrendingDown : TrendingUp

  return (
    <Card>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-gray-900">{formatPercent(ratio)}</p>
      <p
        className={cx(
          'mt-2 inline-flex items-center gap-1 text-xs font-medium',
          trend.tone === 'danger' ? 'text-danger-700' : 'text-success-700',
        )}
      >
        <TrendIcon className="size-3.5" aria-hidden="true" />
        {trend.text}
      </p>
    </Card>
  )
}
