const pad = (value) => String(value).padStart(2, '0')

export const parseDateKey = (dateKey) => {
  const [year, month, day] = dateKey.slice(0, 10).split('-').map(Number)
  return new Date(year, month - 1, day)
}

export const toDateKey = (date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

export const addDays = (dateKey, days) => {
  const date = parseDateKey(dateKey)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export const startOfWeek = (dateKey) => {
  const weekday = (parseDateKey(dateKey).getDay() + 6) % 7
  return addDays(dateKey, -weekday)
}

export const hoursOf = (isoDateTime) => {
  const [hours, minutes] = isoDateTime.slice(11, 16).split(':').map(Number)
  return hours + minutes / 60
}

export const todayKey = () => toDateKey(new Date())

export const nowIso = () => new Date().toISOString()
