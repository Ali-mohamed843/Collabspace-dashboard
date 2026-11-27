import { SOLID_TONES } from '@/components/ui/tones'
import { cx } from '@/lib/classes'

export function ProgressBar({ value, tone = 'brand', label, className }) {
  const clamped = Math.min(Math.max(value, 0), 1)

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 100)}
      className={cx('h-1.5 w-full overflow-hidden rounded-full bg-gray-100', className)}
    >
      <div
        className={cx(
          'h-full origin-left animate-chart-grow-x rounded-full',
          SOLID_TONES[tone] ?? SOLID_TONES.brand,
        )}
        style={{ transform: `scaleX(${clamped})` }}
      />
    </div>
  )
}
