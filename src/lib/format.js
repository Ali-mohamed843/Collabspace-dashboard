import { parseDateKey } from '@/lib/dates'

const LOCALE = 'en-US'
const DATE_ONLY_LENGTH = 10

const shortDate = new Intl.DateTimeFormat(LOCALE, { month: 'short', day: 'numeric' })
const fullDate = new Intl.DateTimeFormat(LOCALE, {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})
const longDate = new Intl.DateTimeFormat(LOCALE, { weekday: 'long', month: 'long', day: 'numeric' })
const monthYear = new Intl.DateTimeFormat(LOCALE, { month: 'long', year: 'numeric' })
const weekday = new Intl.DateTimeFormat(LOCALE, { weekday: 'short' })
const dayNumber = new Intl.DateTimeFormat(LOCALE, { day: 'numeric' })
const time = new Intl.DateTimeFormat(LOCALE, { hour: '2-digit', minute: '2-digit', hour12: false })
const percent = new Intl.NumberFormat(LOCALE, { style: 'percent', maximumFractionDigits: 0 })
const precisePercent = new Intl.NumberFormat(LOCALE, {
  style: 'percent',
  maximumFractionDigits: 1,
})
const compact = new Intl.NumberFormat(LOCALE, { notation: 'compact' })
const relative = new Intl.RelativeTimeFormat(LOCALE, { numeric: 'auto', style: 'short' })
const plural = new Intl.PluralRules(LOCALE)

const RELATIVE_UNITS = [
  { unit: 'day', ms: 86_400_000 },
  { unit: 'hour', ms: 3_600_000 },
  { unit: 'minute', ms: 60_000 },
]

const toDate = (value) => {
  if (value instanceof Date) return value
  return value.length === DATE_ONLY_LENGTH ? parseDateKey(value) : new Date(value)
}

export const formatShortDate = (value) => shortDate.format(toDate(value))
export const formatFullDate = (value) => fullDate.format(toDate(value))
export const formatLongDate = (value) => longDate.format(toDate(value))
export const formatMonthYear = (value) => monthYear.format(toDate(value))
export const formatWeekday = (value) => weekday.format(toDate(value))
export const formatDayNumber = (value) => dayNumber.format(toDate(value))
export const formatTime = (value) => time.format(toDate(value))
export const formatPercent = (ratio) => percent.format(ratio)
export const formatPrecisePercent = (ratio) => precisePercent.format(ratio)
export const formatCompact = (value) => compact.format(value)

export function formatRelative(value, from) {
  const diff = toDate(value) - toDate(from)
  const { unit, ms } =
    RELATIVE_UNITS.find((candidate) => Math.abs(diff) >= candidate.ms) ?? RELATIVE_UNITS.at(-1)
  return relative.format(Math.round(diff / ms), unit)
}

export const pluralize = (count, singular, pluralForm = `${singular}s`) =>
  `${count} ${plural.select(count) === 'one' ? singular : pluralForm}`

export const getInitials = (name) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')

const BYTE_UNITS = ['B', 'KB', 'MB', 'GB']
const BYTES_PER_UNIT = 1024

export function formatBytes(bytes) {
  let value = Number(bytes) || 0
  let unit = 0
  while (value >= BYTES_PER_UNIT && unit < BYTE_UNITS.length - 1) {
    value /= BYTES_PER_UNIT
    unit += 1
  }
  return `${unit === 0 ? value : value.toFixed(1)} ${BYTE_UNITS[unit]}`
}
