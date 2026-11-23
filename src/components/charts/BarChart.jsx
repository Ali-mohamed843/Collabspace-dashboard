import { buildTicks, niceMax } from '@/components/charts/chart-geometry'

const WIDTH = 640
const HEIGHT = 200
const AXIS_GUTTER = 28
const LABEL_GUTTER = 24
const TICK_COUNT = 4
const BAR_RATIO = 0.42

const FILL_TONES = {
  brand: 'fill-brand-500',
  success: 'fill-success-500',
  warning: 'fill-warning-500',
  danger: 'fill-danger-500',
  purple: 'fill-purple-500',
  neutral: 'fill-gray-300',
}

export function BarChart({ items, label }) {
  const max = niceMax(Math.max(...items.map((item) => item.value)), TICK_COUNT)
  const ticks = buildTicks(max, TICK_COUNT)
  const slot = (WIDTH - AXIS_GUTTER) / items.length
  const barWidth = slot * BAR_RATIO

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${WIDTH} ${HEIGHT + LABEL_GUTTER}`}
      className="h-auto w-full overflow-visible"
    >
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
      </g>
      {items.map((item, index) => {
        const height = (item.value / max) * HEIGHT
        const center = AXIS_GUTTER + slot * index + slot / 2
        return (
          <g key={item.label}>
            <rect
              x={center - barWidth / 2}
              y={HEIGHT - height}
              width={barWidth}
              height={height}
              rx={6}
              className={FILL_TONES[item.tone] ?? FILL_TONES.brand}
            >
              <title>{`${item.label}: ${item.value}`}</title>
            </rect>
            <text
              x={center}
              y={HEIGHT + LABEL_GUTTER - 4}
              textAnchor="middle"
              className="fill-gray-500 text-2xs"
            >
              {item.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}
