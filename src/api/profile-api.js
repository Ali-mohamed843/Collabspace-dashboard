import { request, requestPage } from '@/api/client'

const MAX_AVATAR_BYTES = 2 * 1024 * 1024
const AVATAR_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp'])

export const getMyTasks = () => request('/auth/profile/tasks')

export const getMyFiles = () => requestPage('/auth/profile/files', { query: { per_page: 50 } })

export const getMyReport = () => request('/reports/users')

export const avatarProblem = (file) => {
  if (!AVATAR_TYPES.has(file.type)) return 'Use a JPG, PNG or WebP image.'
  if (file.size > MAX_AVATAR_BYTES) return 'The photo must be 2 MB or smaller.'
  return null
}

export function updateProfile({ name, jobTitle, yearsOfExperience, phone, about, avatar }) {
  const body = new FormData()
  body.set('name', name)
  body.set('job_title', jobTitle)
  body.set('years_of_experience', String(yearsOfExperience))
  body.set('phone', phone)
  body.set('about', about)
  if (avatar) body.set('avatar', avatar)
  return request('/auth/profile', { method: 'POST', body })
}

export const removeAvatar = () => request('/auth/profile/avatar', { method: 'DELETE' })

export const changePassword = ({ currentPassword, password }) =>
  request('/auth/password', {
    method: 'PUT',
    body: {
      current_password: currentPassword,
      password,
      password_confirmation: password,
      new_password: password,
      new_password_confirmation: password,
    },
  })
