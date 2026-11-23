const AVATAR_TONES = ['brand', 'purple', 'success', 'warning', 'pink', 'danger']

const DATE_KEY_LENGTH = 10

const FILE_TONES = [
  { test: /pdf/, tone: 'danger' },
  { test: /^image\//, tone: 'purple' },
  { test: /sheet|excel|csv/, tone: 'success' },
]

export const toneForId = (id) => AVATAR_TONES[Math.abs(Number(id) || 0) % AVATAR_TONES.length]

export const toPerson = (person) => ({
  id: person.id,
  name: person.name,
  avatarUrl: person.avatar_url ?? null,
  tone: toneForId(person.id),
})

export const toDateKey = (value) => (value ? String(value).slice(0, DATE_KEY_LENGTH) : null)

export const toDateTime = (date, clock) => `${toDateKey(date)}T${clock}`

export const toFileTone = (mimeType) =>
  FILE_TONES.find(({ test }) => test.test(mimeType ?? ''))?.tone ?? 'brand'

export const toRatio = (percentage) => Math.min(Math.max(Number(percentage) || 0, 0), 100) / 100

export const toMonthlySeries = (months, field) => ({
  labels: months.map((month) => month.month),
  values: months.map((month) => Number(month[field]) || 0),
})

export const toFileRow = (file, { canDelete = false } = {}) => ({
  id: file.id,
  name: file.name,
  tone: toFileTone(file.mime_type),
  size: file.file_size_formatted ?? null,
  uploader: file.uploader?.name ?? file.uploaded_by?.name ?? file.uploaded_by ?? 'Unknown',
  uploadedAt: file.created_at,
  projectName: file.project?.name ?? null,
  canDelete,
})

export const pageMeta = (payload) => {
  const meta = payload?.data?.meta ?? payload?.meta ?? {}
  return {
    page: meta.current_page ?? 1,
    lastPage: meta.last_page ?? 1,
    total: meta.total ?? 0,
  }
}

export const pageItems = (payload) => payload?.data?.data ?? payload?.data ?? []

export const formValues = (formData, name) =>
  formData
    .getAll(name)
    .map(Number)
    .filter((value) => Number.isInteger(value) && value > 0)

export const isSafeExternalUrl = (value) => {
  try {
    return new URL(value).protocol === 'https:'
  } catch {
    return false
  }
}
