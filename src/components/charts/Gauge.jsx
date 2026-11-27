import { buildSemicircleArc } from '@/components/charts/chart-geometry'
import { cx } from '@/lib/classes'

const STROKE_TONES = {
  brand: 'stroke-brand-500',
  success: 'stroke-success-500',
  warning: 'stroke-warning-500',
  dark: 'stroke-gray-900',
}

const NEEDLE_TONES = {
  warning: 'stroke-warning-500',
  dark: 'stroke-gray-900',
}

const NEEDLE_REACH = 0.72
const HUB_RATIO = 0.09

export function Gauge({
  value,
  radius = 28,
  strokeWidth = 6,
  tone = 'brand',
  needle = false,
  needleTone = 'warning',
  label,
  className,
}) {
  const clamped = Math.min(Math.max(value, 0), 1)
  const arc = buildSemicircleArc(radius, strokeWidth)
  const center = radius + strokeWidth / 2
  const needleLength = radius * NEEDLE_REACH
  const hubRadius = Math.max(radius * HUB_RATIO, 2.5)

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${arc.width} ${arc.height + (needle ? hubRadius : 0)}`}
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
        className={cx(STROKE_TONES[tone] ?? STROKE_TONES.brand, 'animate-gauge-fill')}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {needle ? (
        <>
          <g
            className="animate-gauge-needle"
            style={{
              transformOrigin: `${center}px ${center}px`,
              transform: `rotate(${clamped * 180}deg)`,
            }}
          >
            <line
              x1={center}
              y1={center}
              x2={center - needleLength}
              y2={center}
              className={NEEDLE_TONES[needleTone] ?? NEEDLE_TONES.warning}
              strokeWidth={Math.max(strokeWidth * 0.35, 1.5)}
              strokeLinecap="round"
            />
          </g>
          <circle
            cx={center}
            cy={center}
            r={hubRadius}
            className="fill-white stroke-gray-900"
            strokeWidth={Math.max(strokeWidth * 0.3, 1.25)}
          />
        </>
      ) : null}
    </svg>
  )
}
