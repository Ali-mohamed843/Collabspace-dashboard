import { useId } from 'react'
import {
  buildAreaPath,
  buildPoints,
  buildSmoothPath,
  buildTicks,
  niceMax,
} from '@/components/charts/chart-geometry'

const WIDTH = 640
const HEIGHT = 200
const AXIS_GUTTER = 36
const LABEL_GUTTER = 24
const TICK_COUNT = 4

const TONES = {
  brand: { color: 'var(--color-brand-500)', stroke: 'stroke-brand-500' },
  success: { color: 'var(--color-success-500)', stroke: 'stroke-success-500' },
}

export function LineChart({ labels, values, label, tone = 'brand', area = true }) {
  const { color, stroke } = TONES[tone]
  const gradientId = useId()
  const plotWidth = WIDTH - AXIS_GUTTER
  const max = niceMax(Math.max(...values), TICK_COUNT)
  const ticks = buildTicks(max, TICK_COUNT)
  const points = buildPoints(values, { width: plotWidth, height: HEIGHT, max })
  const linePath = buildSmoothPath(points)
  const areaPath = buildAreaPath(linePath, points, HEIGHT)
  const stepX = labels.length > 1 ? plotWidth / (labels.length - 1) : 0

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${WIDTH} ${HEIGHT + LABEL_GUTTER}`}
      className="h-auto w-full overflow-visible"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.18" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="fill-gray-400 text-2xs">
        {ticks.map((tick) => {
          const y = HEIGHT - (tick / max) * HEIGHT
          return (
            <g key={tick}>
              <line
                x1={AXIS_GUTTER}
                x2={WIDTH}
                y1={y}
                y2={y}
                className="stroke-gray-100"
                strokeDasharray="4 4"
              />
              <text x={0} y={y} dominantBaseline="middle">
                {tick}
              </text>
            </g>
          )
        })}
        {labels.map((text, index) => (
          <text
            key={text}
            x={AXIS_GUTTER + index * stepX}
            y={HEIGHT + LABEL_GUTTER - 4}
            textAnchor="middle"
          >
            {text}
          </text>
        ))}
      </g>
      <g transform={`translate(${AXIS_GUTTER} 0)`}>
        {area ? <path d={areaPath} fill={`url(#${gradientId})`} /> : null}
        <path d={linePath} fill="none" className={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </svg>
  )
}
