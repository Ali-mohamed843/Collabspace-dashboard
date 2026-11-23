import { pageItems, pageMeta, toDateKey, toPerson } from '@/api/mappers'

const FALLBACK_ROLES = ['Team Lead', 'Member']

export const readTeamFilters = (searchParams) => ({
  search: searchParams.get('search') ?? '',
  page: Math.max(Number(searchParams.get('page')) || 1, 1),
})

const toMember = (member) => ({
  ...toPerson(member),
  email: member.email ?? '',
  jobTitle: member.job_title ?? '',
  role: member.role_in_team ?? 'Member',
  isLeader: Boolean(member.is_leader),
  joinedAt: toDateKey(member.joined_at),
})

const toTeamCard = (team) => {
  const members = (team.members ?? []).map(toMember)
  return {
    id: team.id,
    name: team.name,
    description: team.description ?? '',
    membersCount: team.members_count ?? members.length,
    projectsCount: team.active_projects_count ?? 0,
    leaders: members.filter((member) => member.isLeader),
    members,
  }
}

export const getTeamsView = (payload) => ({
  teams: pageItems(payload).map(toTeamCard),
  pagination: pageMeta(payload),
})

export const getTeamDetail = (team) => ({
  ...toTeamCard(team),
  creatorName: team.creator?.name ?? null,
  createdAt: toDateKey(team.created_at),
})

export const toRoleOptions = (rolesPayload) => {
  const roles = rolesPayload?.roles?.map((role) => role.value) ?? FALLBACK_ROLES
  return {
    options: roles.map((role) => ({ value: role, label: role })),
    defaultRole: rolesPayload?.default ?? 'Member',
  }
}

export const toCandidates = ({ usersPayload, teamsPayload, team }) => {
  const inTeam = new Set(team.members.map((member) => member.id))
  const people = new Map()
  const add = (person) => {
    if (!inTeam.has(person.id)) {
      people.set(person.id, { ...toPerson(person), caption: person.job_title ?? '' })
    }
  }
  pageItems(usersPayload).forEach(add)
  pageItems(teamsPayload).forEach((other) => (other.members ?? []).forEach(add))
  return [...people.values()].toSorted((a, b) => a.name.localeCompare(b.name))
}
