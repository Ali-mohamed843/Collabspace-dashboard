import { SOFT_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'

export function DetailItem({ icon: Icon, tone, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span
        className={cx('grid size-10 shrink-0 place-items-center rounded-full', SOFT_TONES[tone])}
      >
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <dt className="text-xs text-gray-500">{label}</dt>
        <dd className="truncate text-sm font-medium text-gray-900">{value}</dd>
      </div>
    </div>
  )
}
