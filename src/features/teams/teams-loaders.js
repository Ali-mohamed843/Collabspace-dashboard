import { loadCurrentUser } from '@/api/auth-service'
import { getTeam, listTeamRoles, listTeams } from '@/api/teams-api'
import { listUsers } from '@/api/users-api'
import {
  getTeamDetail,
  getTeamsView,
  readTeamFilters,
  toCandidates,
  toRoleOptions,
} from '@/features/teams/teams-selectors'

const optional = (promise) => promise.catch(() => null)

export async function teamsLoader({ request }) {
  const filters = readTeamFilters(new URL(request.url).searchParams)
  const teams = await listTeams({ search: filters.search, page: filters.page, perPage: 12 })
  return { ...getTeamsView(teams), filters }
}

export async function teamDetailLoader({ params }) {
  const user = await loadCurrentUser()
  const [team, roles, users, teams] = await Promise.all([
    getTeam(params.teamId),
    optional(listTeamRoles()),
    user.canManage ? optional(listUsers({ perPage: 100 })) : null,
    user.canManage ? optional(listTeams()) : null,
  ])
  const detail = getTeamDetail(team)
  return {
    team: detail,
    roles: toRoleOptions(roles),
    candidates: toCandidates({ usersPayload: users, teamsPayload: teams, team: detail }),
  }
}
