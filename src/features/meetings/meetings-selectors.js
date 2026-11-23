import { TODAY } from '@/data/calendar'
import { getMeeting, getMeetingsBetween } from '@/data/meetings'
import { getProject } from '@/data/projects'
import { getUsers } from '@/data/users'
import { groupBy } from '@/lib/collections'
import { addDays, hoursOf, startOfWeek } from '@/lib/dates'
import { formatMonthYear } from '@/lib/format'

const DAY_START_HOUR = 9
const DAY_END_HOUR = 17
const WORK_DAYS = 5
const DAY_SPAN = DAY_END_HOUR - DAY_START_HOUR

const DETAIL_TABS = [
  { value: 'summary', label: 'AI Summary' },
  { value: 'agenda', label: 'Agenda' },
  { value: 'attendees', label: 'Attendees' },
]

const VIEW_OPTIONS = [{ value: 'week', label: 'Week' }]

const toEvent = (meeting) => {
  const start = Math.max(hoursOf(meeting.startsAt), DAY_START_HOUR)
  const end = Math.min(hoursOf(meeting.endsAt), DAY_END_HOUR)
  return {
    id: meeting.id,
    title: meeting.title,
    startsAt: meeting.startsAt,
    endsAt: meeting.endsAt,
    attendees: getUsers(meeting.attendeeIds),
    offset: (start - DAY_START_HOUR) / DAY_SPAN,
    length: (end - start) / DAY_SPAN,
  }
}

export const getCurrentWeekStart = () => startOfWeek(TODAY)

export const shiftWeek = (weekStart, weeks) => addDays(weekStart, weeks * 7)

export const getCalendarViews = () => VIEW_OPTIONS

export function getWeek(weekStart) {
  const weekEnd = addDays(weekStart, WORK_DAYS)
  const meetingsByDay = groupBy(getMeetingsBetween(weekStart, weekEnd), (meeting) =>
    meeting.startsAt.slice(0, 10),
  )

  return {
    label: formatMonthYear(weekStart),
    hours: Array.from({ length: DAY_SPAN + 1 }, (_, index) => DAY_START_HOUR + index),
    days: Array.from({ length: WORK_DAYS }, (_, index) => {
      const dateKey = addDays(weekStart, index)
      return {
        dateKey,
        isToday: dateKey === TODAY,
        events: (meetingsByDay.get(dateKey) ?? []).map(toEvent),
      }
    }),
  }
}

export const getMeetingDetailTabs = () => DETAIL_TABS

export const resolveMeetingDetailTab = (value) =>
  DETAIL_TABS.some((tab) => tab.value === value) ? value : DETAIL_TABS[0].value

export function getMeetingDetail(meetingId) {
  const meeting = getMeeting(meetingId)
  if (!meeting) return null
  return {
    id: meeting.id,
    title: meeting.title,
    projectName: getProject(meeting.projectId).name,
    startsAt: meeting.startsAt,
    endsAt: meeting.endsAt,
    attendees: getUsers(meeting.attendeeIds),
    agenda: meeting.agenda,
    keyPoints: meeting.keyPoints,
  }
}
