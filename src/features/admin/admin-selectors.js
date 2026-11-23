import { pageItems, pageMeta, toDateKey, toPerson } from '@/api/mappers'
import { nowIso } from '@/lib/dates'
import { formatRelative } from '@/lib/format'

const TABS = [
  { value: 'users', label: 'Users' },
  { value: 'ai', label: 'AI settings' },
  { value: 'audit', label: 'Audit log' },
]

export const toSettingValue = (type, raw) => {
  if (type === 'boolean') return raw === 'true'
  if (type === 'number') return Number(raw)
  return String(raw ?? '').trim()
}

const ROLES = ['Administrator', 'Project Manager', 'Team Member']
const STATUSES = ['active', 'inactive']
const ROLE_TONES = {
  Administrator: 'danger',
  'Project Manager': 'purple',
  'Team Member': 'neutral',
}

const SETTING_LABELS = {
  ai_provider: {
    label: 'Provider',
    hint: 'Which AI service answers questions and writes summaries.',
  },
  ai_model: { label: 'Model', hint: 'The model name sent to the provider.' },
  ai_temperature: {
    label: 'Creativity (temperature)',
    hint: '0 gives focused, repeatable answers; 1 gives more varied ones.',
    type: 'number',
  },
}

export const getAdminTabs = () => TABS

export const resolveAdminTab = (value) =>
  TABS.some((tab) => tab.value === value) ? value : TABS[0].value

export const getRoleOptions = (anyLabel) => [
  ...(anyLabel ? [{ value: '', label: anyLabel }] : []),
  ...ROLES.map((role) => ({ value: role, label: role })),
]

export const getStatusOptions = (anyLabel) => [
  ...(anyLabel ? [{ value: '', label: anyLabel }] : []),
  ...STATUSES.map((status) => ({
    value: status,
    label: status === 'active' ? 'Active' : 'Inactive',
  })),
]

export const readAdminFilters = (searchParams) => ({
  tab: resolveAdminTab(searchParams.get('tab')),
  search: searchParams.get('search') ?? '',
  role: searchParams.get('role') ?? '',
  status: searchParams.get('status') ?? '',
  page: Math.max(Number(searchParams.get('page')) || 1, 1),
})

const toUserRow = (user) => {
  const role = user.roles?.[0] ?? user.role ?? 'Team Member'
  return {
    ...toPerson(user),
    email: user.email ?? '',
    jobTitle: user.job_title ?? '',
    yearsOfExperience: user.years_of_experience ?? 0,
    role,
    roleTone: ROLE_TONES[role] ?? 'neutral',
    status: user.status ?? 'active',
    createdAt: toDateKey(user.created_at),
  }
}

export const getUsersView = (payload) => ({
  rows: pageItems(payload).map(toUserRow),
  pagination: pageMeta(payload),
})

const humanize = (key) => {
  const words = key.replaceAll('_', ' ').replace(/^ai /, 'AI ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

const NUMBER_TYPES = new Set(['integer', 'int', 'float', 'number', 'decimal'])

const inputTypeOf = (setting) => {
  if (setting.type === 'boolean' || typeof setting.value === 'boolean') return 'boolean'
  if (NUMBER_TYPES.has(setting.type) || typeof setting.value === 'number') return 'number'
  return 'text'
}

const settingsList = (payload) => {
  const source = payload?.settings ?? payload
  if (Array.isArray(source)) return source
  if (source && typeof source === 'object') {
    return Object.entries(source).map(([key, value]) =>
      value && typeof value === 'object' && 'value' in value ? { key, ...value } : { key, value },
    )
  }
  return []
}

export const getAiSettingsView = (payload) =>
  settingsList(payload)
    .filter(
      (setting) => setting.key && (setting.value === null || typeof setting.value !== 'object'),
    )
    .map((setting) => ({
      key: setting.key,
      value: setting.value === null || setting.value === undefined ? '' : String(setting.value),
      label: SETTING_LABELS[setting.key]?.label ?? humanize(setting.key),
      hint: SETTING_LABELS[setting.key]?.hint ?? setting.description ?? null,
      type: SETTING_LABELS[setting.key]?.type ?? inputTypeOf(setting),
      updatedBy: setting.updated_by?.name ?? null,
    }))

const toLogRow = (log, now) => ({
  id: log.id,
  user: log.user ? toPerson(log.user) : null,
  category: log.category ?? '—',
  action: log.action ?? '',
  description: log.description ?? '',
  ip: log.ip_address ?? log.ip ?? null,
  at: log.created_at,
  when: log.created_at ? formatRelative(log.created_at, now) : '',
})

export const getAuditView = (payload) => {
  const now = nowIso()
  return {
    rows: pageItems(payload).map((log) => toLogRow(log, now)),
    pagination: pageMeta(payload),
  }
}
