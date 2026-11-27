const NICE_STEPS = [1, 2, 2.5, 5, 10]

export function niceMax(value, tickCount) {
  if (value <= 0) return tickCount
  const rawStep = value / tickCount
  const magnitude = 10 ** Math.floor(Math.log10(rawStep))
  const step = NICE_STEPS.find((candidate) => candidate * magnitude >= rawStep) * magnitude
  return step * tickCount
}

export function buildTicks(max, tickCount) {
  return Array.from({ length: tickCount + 1 }, (_, index) => (max / tickCount) * index)
}

export function buildPoints(values, { width, height, max }) {
  const stepX = values.length > 1 ? width / (values.length - 1) : 0
  return values.map((value, index) => ({
    x: index * stepX,
    y: height - (value / max) * height,
  }))
}

export function buildSmoothPath(points) {
  if (points.length === 0) return ''
  const [first, ...rest] = points
  const segments = rest.map((point, index) => {
    const previous = points[index]
    const beforePrevious = points[index - 1] ?? previous
    const next = points[index + 2] ?? point
    const low = Math.min(previous.y, point.y)
    const high = Math.max(previous.y, point.y)
    const clampY = (value) => Math.min(Math.max(value, low), high)
    const c1x = previous.x + (point.x - beforePrevious.x) / 6
    const c1y = clampY(previous.y + (point.y - beforePrevious.y) / 6)
    const c2x = point.x - (next.x - previous.x) / 6
    const c2y = clampY(point.y - (next.y - previous.y) / 6)
    return `C${c1x},${c1y} ${c2x},${c2y} ${point.x},${point.y}`
  })
  return `M${first.x},${first.y} ${segments.join(' ')}`
}

export function buildAreaPath(linePath, points, baseline) {
  if (points.length === 0) return ''
  const first = points[0]
  const last = points[points.length - 1]
  return `${linePath} L${last.x},${baseline} L${first.x},${baseline} Z`
}

export function buildSemicircleArc(radius, strokeWidth) {
  const center = radius + strokeWidth / 2
  return {
    path: `M${strokeWidth / 2},${center} A${radius},${radius} 0 0 1 ${center + radius},${center}`,
    width: center * 2,
    height: center + strokeWidth / 2,
  }
}
