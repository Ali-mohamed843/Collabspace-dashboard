import { request, requestPage } from '@/api/client'

export const getAiSettings = () => request('/ai/settings')

export const updateAiSettings = (settings) =>
  request('/ai/settings', { method: 'PUT', body: { settings } })

export const listAuditLogs = ({ page, perPage = 20, category, search } = {}) =>
  requestPage('/audit-logs', { query: { page, per_page: perPage, category, search } })
