import { request, requestPage } from '@/api/client'

const userPath = (userId) => `/users/${encodeURIComponent(userId)}`

export const listUsers = ({ search, role, status, page, perPage = 15 } = {}) =>
  requestPage('/users', { query: { search, role, status, page, per_page: perPage } })

export const getUser = (userId) => request(userPath(userId))

export const createUser = (user) => request('/users', { method: 'POST', body: user })

export const updateUser = (userId, changes) =>
  request(userPath(userId), { method: 'PUT', body: changes })

export const deleteUser = (userId) => request(userPath(userId), { method: 'DELETE' })
