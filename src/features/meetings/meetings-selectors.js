import { isSafeExternalUrl, pageItems, toDateKey, toDateTime, toPerson } from '@/api/mappers'
import { PRIORITY, meetingStatusOf, optionsOf } from '@/data/enums'
import { groupBy } from '@/lib/collections'
import { addDays, hoursOf, startOfWeek, todayKey } from '@/lib/dates'
import { formatMonthYear } from '@/lib/format'

const DAY_START_HOUR = 8
const DAY_END_HOUR = 20
const WEEK_DAYS = 7
const DAY_SPAN = DAY_END_HOUR - DAY_START_HOUR
const WEEK_KEY = /^\d{4}-\d{2}-\d{2}$/
const TIME_LENGTH = 5

const toMinutes = (clock) => {
  const [hours, minutes] = String(clock ?? '')
    .split(':')
    .map(Number)
  return Number.isFinite(hours) && Number.isFinite(minutes) ? hours * 60 + minutes : null
}

const minutesBetween = (start, end) => {
  const from = toMinutes(start)
  const to = toMinutes(end)
  return from === null || to === null || to <= from ? 30 : to - from
}

const DETAIL_TABS = [
  { value: 'summary', label: 'AI Summary' },
  { value: 'agenda', label: 'Agenda' },
  { value: 'attendees', label: 'Attendees' },
]

export const readMeetingFilters = (searchParams) => {
  const week = searchParams.get('week')
  return {
    weekStart: startOfWeek(week && WEEK_KEY.test(week) ? week : todayKey()),
    projectId: searchParams.get('project') ?? '',
  }
}

export const shiftWeek = (weekStart, weeks) => addDays(weekStart, weeks * WEEK_DAYS)

export const getCurrentWeekStart = () => startOfWeek(todayKey())

const toEvent = (meeting) => {
  const startsAt = toDateTime(meeting.meeting_date, meeting.start_time)
  const endsAt = toDateTime(meeting.meeting_date, meeting.end_time)
  const start = Math.min(Math.max(hoursOf(startsAt), DAY_START_HOUR), DAY_END_HOUR)
  const end = Math.max(Math.min(hoursOf(endsAt), DAY_END_HOUR), start)
  return {
    id: meeting.id,
    title: meeting.title,
    dateKey: toDateKey(meeting.meeting_date),
    startsAt,
    endsAt,
    attendees: (meeting.participants ?? []).map(toPerson),
    offset: (start - DAY_START_HOUR) / DAY_SPAN,
    length: Math.max(end - start, 0.5) / DAY_SPAN,
    compact: hoursOf(endsAt) - hoursOf(startsAt) < 1,
  }
}

export const getSearchableMeetings = (meetingsPayload) =>
  pageItems(meetingsPayload).map((meeting) => ({
    ...toEvent(meeting),
    searchText: [meeting.title, meeting.description, meeting.project?.name]
      .filter(Boolean)
      .join(' ')
      .toLowerCase(),
  }))

export function findMeetings(meetings, query) {
  const needle = query.trim().toLowerCase()
  if (!needle) return null
  const today = todayKey()
  const matches = meetings
    .filter((meeting) => meeting.searchText.includes(needle))
    .toSorted((a, b) => b.startsAt.localeCompare(a.startsAt))
  const byDay = groupBy(matches, (meeting) => meeting.dateKey)
  return {
    total: matches.length,
    days: [...byDay.entries()].map(([dateKey, events]) => ({
      dateKey,
      isToday: dateKey === today,
      events,
    })),
  }
}

export function getWeek(meetingsPayload, weekStart) {
  const today = todayKey()
  const weekEnd = addDays(weekStart, WEEK_DAYS)
  const events = pageItems(meetingsPayload)
    .map(toEvent)
    .filter((event) => event.dateKey >= weekStart && event.dateKey < weekEnd)
    .toSorted((a, b) => a.startsAt.localeCompare(b.startsAt))
  const byDay = groupBy(events, (event) => event.dateKey)

  return {
    weekStart,
    label: formatMonthYear(weekStart),
    total: events.length,
    hours: Array.from({ length: DAY_SPAN + 1 }, (_, index) => DAY_START_HOUR + index),
    days: Array.from({ length: WEEK_DAYS }, (_, index) => {
      const dateKey = addDays(weekStart, index)
      return { dateKey, isToday: dateKey === today, events: byDay.get(dateKey) ?? [] }
    }),
  }
}

export const getMeetingDetailTabs = () => DETAIL_TABS

export const resolveMeetingDetailTab = (value) =>
  DETAIL_TABS.some((tab) => tab.value === value) ? value : DETAIL_TABS[0].value

const toLine = (item) => {
  if (typeof item === 'string') return item
  if (!item || typeof item !== 'object') return ''
  const details = [item.suggested_assignee ?? item.assignee, item.priority].filter(Boolean)
  const title = item.title ?? item.task ?? item.description ?? ''
  return details.length > 0 ? `${title} (${details.join(' · ')})` : title
}

const toLines = (items) => {
  if (Array.isArray(items)) return items.map(toLine).filter(Boolean)
  if (items && typeof items === 'object') {
    return Object.entries(items).map(([person, task]) => `${person}: ${toLine(task)}`)
  }
  return []
}

const toSummary = (summary) =>
  summary
    ? {
        text: summary.summary ?? '',
        decisions: toLines(summary.decisions_made),
        actionItems: toLines(summary.action_items),
        actionItemTitles: (Array.isArray(summary.action_items) ? summary.action_items : [])
          .map((item) => (typeof item === 'string' ? item : (item?.title ?? '')))
          .filter(Boolean),
        actionItemsSource: Array.isArray(summary.action_items) ? summary.action_items : [],
        assignedTasks: toLines(summary.assigned_tasks),
        risks: toLines(summary.risks),
        nextSteps: toLines(summary.next_steps),
        generatedByAi: Boolean(summary.generated_by_ai),
      }
    : null

export const getMeetingDetail = (meeting) => ({
  id: meeting.id,
  title: meeting.title,
  description: meeting.description ?? '',
  status: meetingStatusOf(meeting.status),
  projectId: meeting.project?.id ?? meeting.project_id,
  projectName: meeting.project?.name ?? 'No project',
  dateKey: toDateKey(meeting.meeting_date),
  startTime: String(meeting.start_time ?? '').slice(0, TIME_LENGTH),
  endTime: String(meeting.end_time ?? '').slice(0, TIME_LENGTH),
  durationMinutes: minutesBetween(meeting.start_time, meeting.end_time),
  startsAt: toDateTime(meeting.meeting_date, meeting.start_time),
  endsAt: toDateTime(meeting.meeting_date, meeting.end_time),
  meetingLink: meeting.meeting_link ?? '',
  joinUrl: isSafeExternalUrl(meeting.meeting_link) ? meeting.meeting_link : null,
  creatorName: meeting.creator?.name ?? null,
  attendees: (meeting.participants ?? []).map((participant) => ({
    ...toPerson(participant),
    role: participant.job_title ?? 'Participant',
    attended: Boolean(participant.attended),
  })),
  summary: toSummary(meeting.summary),
})

export const getPriorityOptions = () => optionsOf(PRIORITY)

const DURATIONS = [15, 30, 45, 60, 90, 120]

export const getDurationOptions = () =>
  DURATIONS.map((minutes) => ({
    value: String(minutes),
    label: minutes < 60 ? `${minutes} min` : `${minutes / 60} hour${minutes > 60 ? 's' : ''}`,
  }))

export const toProjectOptions = (payload, anyLabel) => [
  ...(anyLabel ? [{ value: '', label: anyLabel }] : []),
  ...pageItems(payload).map((project) => ({ value: String(project.id), label: project.name })),
]

export const toParticipantOptions = (projectTeams) => {
  const people = new Map()
  for (const team of projectTeams ?? []) {
    for (const member of team.members ?? []) {
      people.set(member.id, { ...toPerson(member), caption: member.role_in_team })
    }
  }
  return [...people.values()].toSorted((a, b) => a.name.localeCompare(b.name))
}

export const splitLines = (value) =>
  String(value ?? '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

const toActionItem = (item) => (typeof item === 'string' ? { title: item } : item)

const parseActionItems = (sourceJson) => {
  try {
    const parsed = JSON.parse(sourceJson ?? '[]')
    return Array.isArray(parsed) ? parsed.map(toActionItem) : []
  } catch {
    return []
  }
}

export function mergeActionItems(lines, sourceJson) {
  const source = parseActionItems(sourceJson)
  const byTitle = new Map(source.filter((item) => item?.title).map((item) => [item.title, item]))
  return lines.map((title) => byTitle.get(title) ?? { title })
}
