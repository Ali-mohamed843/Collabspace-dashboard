import { useId, useState } from 'react'
import {
  buildAreaPath,
  buildPoints,
  buildSmoothPath,
  buildTicks,
  niceMax,
} from '@/components/charts/chart-geometry'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { cx } from '@/lib/classes'

const WIDTH = 640
const DEFAULT_HEIGHT = 200
const AXIS_GUTTER = 36
const LABEL_GUTTER = 24
const TICK_COUNT = 4

const TONES = {
  brand: { color: 'var(--color-brand-500)', stroke: 'stroke-brand-500', fill: 'fill-brand-500' },
  success: {
    color: 'var(--color-success-500)',
    stroke: 'stroke-success-500',
    fill: 'fill-success-500',
  },
}

export function LineChart({
  labels,
  values,
  label,
  tone = 'brand',
  area = true,
  valueLabel,
  height: HEIGHT = DEFAULT_HEIGHT,
}) {
  const TOTAL_HEIGHT = HEIGHT + LABEL_GUTTER
  const { color, stroke, fill } = TONES[tone] ?? TONES.brand
  const gradientId = useId()
  const [active, setActive] = useState(null)
  const plotWidth = WIDTH - AXIS_GUTTER
  const max = niceMax(Math.max(...values), TICK_COUNT)
  const ticks = buildTicks(max, TICK_COUNT)
  const points = buildPoints(values, { width: plotWidth, height: HEIGHT, max })
  const linePath = buildSmoothPath(points)
  const areaPath = buildAreaPath(linePath, points, HEIGHT)
  const stepX = labels.length > 1 ? plotWidth / (labels.length - 1) : plotWidth
  const activePoint = active === null ? null : points[active]

  return (
    <div className="relative" onPointerLeave={() => setActive(null)}>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${TOTAL_HEIGHT}`}
        className="h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.18" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="fill-gray-400 text-xl sm:text-xs lg:text-2xs">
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
              y={TOTAL_HEIGHT - 4}
              textAnchor="middle"
            >
              {text}
            </text>
          ))}
        </g>
        <g transform={`translate(${AXIS_GUTTER} 0)`}>
          {area ? (
            <path d={areaPath} fill={`url(#${gradientId})`} className="animate-chart-fade" />
          ) : null}
          <path
            d={linePath}
            fill="none"
            stroke={color}
            pathLength="1"
            strokeDasharray="1"
            className={cx(stroke, 'animate-chart-draw')}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {activePoint ? (
            <>
              <line
                x1={activePoint.x}
                x2={activePoint.x}
                y1={0}
                y2={HEIGHT}
                className="stroke-gray-200"
                strokeDasharray="3 3"
              />
              <circle
                cx={activePoint.x}
                cy={activePoint.y}
                r="4.5"
                className={cx(fill, 'stroke-white')}
                strokeWidth="2"
              />
            </>
          ) : null}
          {points.map((point, index) => (
            <rect
              key={labels[index] ?? index}
              x={point.x - stepX / 2}
              y={0}
              width={stepX}
              height={HEIGHT}
              fill="transparent"
              tabIndex={0}
              aria-label={`${labels[index]}: ${values[index]}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className="cursor-crosshair outline-none"
            />
          ))}
        </g>
      </svg>
      {activePoint ? (
        <ChartTooltip
          x={((AXIS_GUTTER + activePoint.x) / WIDTH) * 100}
          y={(activePoint.y / TOTAL_HEIGHT) * 100}
          title={labels[active]}
          value={values[active]}
          valueLabel={valueLabel}
        />
      ) : null}
    </div>
  )
}
