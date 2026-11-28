import { useState } from 'react'
import { buildTicks, niceMax } from '@/components/charts/chart-geometry'
import { ChartTooltip } from '@/components/charts/ChartTooltip'
import { cx } from '@/lib/classes'

const STAGGER_MS = 80
const WIDTH = 640
const HEIGHT = 200
const AXIS_GUTTER = 28
const LABEL_GUTTER = 24
const TICK_COUNT = 4
const BAR_RATIO = 0.42
const TOTAL_HEIGHT = HEIGHT + LABEL_GUTTER

const FILL_TONES = {
  brand: 'fill-brand-500',
  success: 'fill-success-500',
  warning: 'fill-warning-500',
  danger: 'fill-danger-500',
  purple: 'fill-purple-500',
  neutral: 'fill-gray-300',
}

export function BarChart({ items, label, valueLabel }) {
  const [active, setActive] = useState(null)
  const max = niceMax(Math.max(...items.map((item) => item.value)), TICK_COUNT)
  const ticks = buildTicks(max, TICK_COUNT)
  const slot = (WIDTH - AXIS_GUTTER) / items.length
  const barWidth = slot * BAR_RATIO
  const centerOf = (index) => AXIS_GUTTER + slot * index + slot / 2
  const heightOf = (item) => (item.value / max) * HEIGHT
  const activeItem = active === null ? null : items[active]

  return (
    <div className="relative" onPointerLeave={() => setActive(null)}>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${WIDTH} ${TOTAL_HEIGHT}`}
        className="h-auto w-full overflow-visible"
      >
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
        </g>
        {activeItem ? (
          <rect
            x={centerOf(active) - slot / 2 + 2}
            y={0}
            width={slot - 4}
            height={HEIGHT}
            rx={6}
            className="fill-gray-100"
          />
        ) : null}
        {items.map((item, index) => {
          const center = centerOf(index)
          const height = heightOf(item)
          return (
            <g key={item.label}>
              <rect
                x={center - barWidth / 2}
                y={HEIGHT - height}
                width={barWidth}
                height={height}
                rx={6}
                style={{ animationDelay: `${index * STAGGER_MS}ms` }}
                className={cx(
                  FILL_TONES[item.tone] ?? FILL_TONES.brand,
                  'transform-fill-box origin-bottom animate-chart-grow-y',
                )}
              />
              <text
                x={center}
                y={TOTAL_HEIGHT - 4}
                textAnchor="middle"
                className="fill-gray-500 text-xl sm:text-xs lg:text-2xs"
              >
                {item.label}
              </text>
              <rect
                x={center - slot / 2}
                y={0}
                width={slot}
                height={TOTAL_HEIGHT}
                fill="transparent"
                tabIndex={0}
                aria-label={`${item.label}: ${item.value}`}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(null)}
                className="cursor-pointer outline-none"
              />
            </g>
          )
        })}
      </svg>
      {activeItem ? (
        <ChartTooltip
          x={(centerOf(active) / WIDTH) * 100}
          y={((HEIGHT - heightOf(activeItem)) / TOTAL_HEIGHT) * 100}
          title={activeItem.title ?? activeItem.label}
          value={activeItem.value}
          valueLabel={valueLabel}
        />
      ) : null}
    </div>
  )
}
