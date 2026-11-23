import { getMeeting, listMeetings } from '@/api/meetings-api'
import { getProjectTeams, listProjects } from '@/api/projects-api'
import {
  getMeetingDetail,
  getWeek,
  readMeetingFilters,
  toParticipantOptions,
  toProjectOptions,
} from '@/features/meetings/meetings-selectors'

export async function meetingsLoader({ request }) {
  const filters = readMeetingFilters(new URL(request.url).searchParams)
  const [meetings, projects] = await Promise.all([
    listMeetings({ projectId: filters.projectId || undefined }),
    listProjects({ perPage: 100 }),
  ])
  return {
    filters,
    week: getWeek(meetings, filters.weekStart),
    projects: toProjectOptions(projects),
  }
}

export async function meetingDetailLoader({ params }) {
  const meeting = getMeetingDetail(await getMeeting(params.meetingId))
  return { meeting }
}

export async function participantsLoader({ params }) {
  return {
    projectId: params.projectId,
    people: toParticipantOptions(await getProjectTeams(params.projectId)),
  }
}
