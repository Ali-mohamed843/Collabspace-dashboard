import { Card } from '@/components/ui'
import { formatPercent } from '@/lib/format'

export function RateCard({ label, ratio, caption }) {
  return (
    <Card>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-semibold text-gray-900">{formatPercent(ratio)}</p>
      <p className="mt-2 text-xs text-gray-500">{caption}</p>
    </Card>
  )
}
