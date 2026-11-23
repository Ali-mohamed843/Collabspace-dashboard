import { buildSemicircleArc } from '@/components/charts/chart-geometry'
import { cx } from '@/lib/classes'

const STROKE_TONES = {
  brand: 'stroke-brand-500',
  success: 'stroke-success-500',
  warning: 'stroke-warning-500',
}

export function Gauge({ value, radius = 28, strokeWidth = 6, tone = 'brand', label, className }) {
  const clamped = Math.min(Math.max(value, 0), 1)
  const arc = buildSemicircleArc(radius, strokeWidth)

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${arc.width} ${arc.height}`}
      className={cx('overflow-visible', className)}
    >
      <path
        d={arc.path}
        fill="none"
        className="stroke-gray-100"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      <path
        d={arc.path}
        fill="none"
        pathLength="1"
        strokeDasharray={`${clamped} 1`}
        className={STROKE_TONES[tone]}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </svg>
  )
}
