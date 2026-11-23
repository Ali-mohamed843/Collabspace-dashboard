import { TODAY } from '@/data/calendar'

const MEETINGS = [
  {
    id: 'm-05',
    title: 'Weekly Kickoff',
    projectId: 'p-alpha',
    startsAt: '2025-12-08T09:00:00',
    endsAt: '2025-12-08T10:00:00',
    attendeeIds: ['u-mohamed-salah', 'u-ramzy-khaled', 'u-sohaib-rady', 'u-mohamed-ahmed'],
    agenda: ['Review last week', 'Agree on sprint goals', 'Risks and blockers'],
    keyPoints: [
      'Sprint goal is a working onboarding wizard on staging.',
      'Copy for step three is the main risk.',
    ],
  },
  {
    id: 'm-06',
    title: 'Client Sync',
    projectId: 'p-septioo',
    startsAt: '2025-12-09T11:00:00',
    endsAt: '2025-12-09T12:00:00',
    attendeeIds: ['u-mohamed-salah', 'u-gaia-emam', 'u-anas-mohamed'],
    agenda: ['Demo the KPI dashboard', 'Collect feedback', 'Confirm the next milestone'],
    keyPoints: ['Client approved the KPI layout.', 'Exports to PDF move to January.'],
  },
  {
    id: 'm-01',
    title: 'Design Review',
    projectId: 'p-alpha',
    startsAt: '2025-12-10T14:00:00',
    endsAt: '2025-12-10T15:00:00',
    attendeeIds: [
      'u-mohamed-ahmed',
      'u-mahmoud-farrag',
      'u-mohamed-salah',
      'u-ramzy-khaled',
      'u-gaia-emam',
    ],
    agenda: ['Dashboard layout board', 'Design token updates', 'Accessibility findings'],
    keyPoints: [
      'The new dashboard layout is approved with minor spacing changes.',
      'Design tokens move to a single source shared by web and mobile.',
      'Contrast issues on secondary buttons will be fixed this sprint.',
      'Next review is scheduled after the onboarding wizard ships.',
    ],
  },
  {
    id: 'm-07',
    title: 'QA Review',
    projectId: 'p-septioo',
    startsAt: '2025-12-11T09:30:00',
    endsAt: '2025-12-11T10:30:00',
    attendeeIds: ['u-ali-mohamed', 'u-mohamed-salah', 'u-khaled-mousa'],
    agenda: ['Regression results', 'Role-based access testing'],
    keyPoints: ['Two regressions found in the export flow.', 'Access rules pass for all roles.'],
  },
  {
    id: 'm-08',
    title: 'Backend Sync',
    projectId: 'p-alpha',
    startsAt: '2025-12-11T15:00:00',
    endsAt: '2025-12-11T16:00:00',
    attendeeIds: ['u-sohaib-rady', 'u-ramzy-khaled'],
    agenda: ['Status API rollout', 'Rate limits'],
    keyPoints: ['Status API is live on staging.', 'Rate limits ship with the next release.'],
  },
  {
    id: 'm-02',
    title: 'Sprint Planning Meeting',
    projectId: 'p-septioo',
    startsAt: '2025-12-12T12:00:00',
    endsAt: '2025-12-12T13:30:00',
    attendeeIds: ['u-mohamed-salah', 'u-anas-mohamed', 'u-ali-mohamed', 'u-khaled-mousa'],
    agenda: ['Velocity review', 'Next sprint scope', 'Capacity'],
    keyPoints: ['Next sprint focuses on data sync and QA.', 'Capacity is reduced by one person.'],
  },
  {
    id: 'm-03',
    title: 'UX Feedback Session',
    projectId: 'p-nova',
    startsAt: '2025-12-16T10:00:00',
    endsAt: '2025-12-16T11:00:00',
    attendeeIds: ['u-adham-mohamed', 'u-mahmoud-farrag', 'u-gaia-emam'],
    agenda: ['Field test findings', 'Offline mode feedback'],
    keyPoints: ['Field teams want bigger tap targets.', 'Offline mode works well on Android.'],
  },
  {
    id: 'm-04',
    title: 'Billing Migration Sync',
    projectId: 'p-orbit',
    startsAt: '2025-12-18T15:00:00',
    endsAt: '2025-12-18T15:30:00',
    attendeeIds: ['u-sohaib-rady', 'u-khaled-mousa'],
    agenda: ['Migration script status'],
    keyPoints: ['Migration stays on hold until the provider contract is signed.'],
  },
]

const MEETINGS_BY_ID = new Map(MEETINGS.map((meeting) => [meeting.id, meeting]))

const byStart = (a, b) => a.startsAt.localeCompare(b.startsAt)

const MEETINGS_BY_START = MEETINGS.toSorted(byStart)

export const getMeeting = (meetingId) => MEETINGS_BY_ID.get(meetingId)

export const getUpcomingMeetings = (limit) =>
  MEETINGS_BY_START.filter((meeting) => meeting.startsAt >= TODAY).slice(0, limit)

export const getMeetingsBetween = (fromDateKey, toDateKey) =>
  MEETINGS_BY_START.filter(
    (meeting) => meeting.startsAt >= fromDateKey && meeting.startsAt < toDateKey,
  )
