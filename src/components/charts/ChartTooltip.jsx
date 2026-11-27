export function ChartTooltip({ x, y, title, value, valueLabel }) {
  return (
    <div
      role="status"
      className="pointer-events-none absolute z-10 min-w-24 -translate-x-1/2 -translate-y-full rounded-control border border-gray-100 bg-surface px-3 py-2 text-xs whitespace-nowrap shadow-popover"
      style={{ left: `${x}%`, top: `calc(${y}% - 0.75rem)` }}
    >
      <p className="font-medium text-gray-900">{title}</p>
      <p className="text-gray-500">
        {valueLabel ? `${valueLabel}: ` : null}
        <span className="font-semibold text-gray-900">{value}</span>
      </p>
    </div>
  )
}
