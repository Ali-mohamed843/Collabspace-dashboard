import { Gauge } from '@/components/charts'
import { Card, ProgressBar } from '@/components/ui'
import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'
import { formatPercent } from '@/lib/format'

export function StatCard({ label, value, ratio, tone, caption, share, fraction, icon: Icon }) {
  const isRate = ratio !== undefined

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-gray-500">{label}</p>
          <p className="mt-2 text-3xl font-semibold text-gray-900">
            {isRate ? formatPercent(ratio) : value}
          </p>
        </div>
        {isRate ? (
          <Gauge
            value={ratio}
            tone="dark"
            needle
            label={`${label} ${formatPercent(ratio)}`}
            className="w-16"
          />
        ) : (
          <span className={cx('grid size-10 place-items-center rounded-full', SOFT_TONES[tone])}>
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500">{caption}</p>
      {share !== undefined ? (
        <div className="flex items-center gap-3">
          <ProgressBar value={share} tone={tone} label={`${label}: ${fraction}`} />
          <span className="text-xs whitespace-nowrap text-gray-600">{fraction}</span>
        </div>
      ) : null}
    </Card>
  )
}
