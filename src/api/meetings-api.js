import { request, requestPage } from '@/api/client'

const AI_TIMEOUT_MS = 60000

const meetingPath = (meetingId) => `/meetings/${encodeURIComponent(meetingId)}`

export const listMeetings = ({ projectId, timeFilter, search, page, perPage = 100 } = {}) =>
  requestPage('/meetings', {
    query: { project_id: projectId, time_filter: timeFilter, search, page, per_page: perPage },
  })

export const getMeeting = (meetingId) => request(meetingPath(meetingId))

export const scheduleMeeting = ({ participants, ...meeting }) =>
  request('/meetings', {
    method: 'POST',
    body: { ...meeting, participants, attendee_ids: participants },
  })

export const updateMeeting = (meetingId, { participants, ...changes }) =>
  request(meetingPath(meetingId), {
    method: 'PUT',
    body: { ...changes, participants, attendee_ids: participants },
  })

export const deleteMeeting = (meetingId) => request(meetingPath(meetingId), { method: 'DELETE' })

export const markAttendance = (meetingId, attendance) =>
  request(`${meetingPath(meetingId)}/attendance`, { method: 'PATCH', body: { attendance } })

export const generateSummary = (meetingId, notes) =>
  request(`${meetingPath(meetingId)}/summary/generate`, {
    method: 'POST',
    body: { transcript: notes, notes },
    timeoutMs: AI_TIMEOUT_MS,
  })

export const updateSummary = (meetingId, summary) =>
  request(`${meetingPath(meetingId)}/summary`, { method: 'PUT', body: summary })

export const createTasksFromSummary = (meetingId, { priority, dueDate }) =>
  request(`${meetingPath(meetingId)}/summary/create-tasks`, {
    method: 'POST',
    body: { default_priority: priority, default_due_date: dueDate },
  })
