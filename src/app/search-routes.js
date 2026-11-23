import { loadCurrentUser } from '@/api/auth-service'
import { listFiles } from '@/api/files-api'
import { pageItems } from '@/api/mappers'
import { listProjects } from '@/api/projects-api'
import { listTeams } from '@/api/teams-api'
import { listUsers } from '@/api/users-api'
import { ROUTES } from '@/app/routes'

const MIN_QUERY_LENGTH = 2
const MAX_QUERY_LENGTH = 100
const PER_GROUP = 5

const optional = (promise) => promise.catch(() => null)

const GROUPS = [
  {
    id: 'projects',
    label: 'Projects',
    load: (search) => listProjects({ search, perPage: PER_GROUP }),
    toItem: (project) => ({
      id: `project-${project.id}`,
      title: project.name,
      subtitle: project.status ?? '',
      to: ROUTES.project(project.id),
    }),
  },
  {
    id: 'teams',
    label: 'Teams',
    load: (search) => listTeams({ search, perPage: PER_GROUP }),
    toItem: (team) => ({
      id: `team-${team.id}`,
      title: team.name,
      subtitle: `${team.members_count ?? 0} members`,
      to: ROUTES.team(team.id),
    }),
  },
  {
    id: 'files',
    label: 'Files',
    load: (search) => listFiles({ search, perPage: PER_GROUP }),
    toItem: (file) => ({
      id: `file-${file.id}`,
      title: file.name,
      subtitle: file.project?.name ?? '',
      to: file.project?.id ? `${ROUTES.project(file.project.id)}?tab=files` : ROUTES.profile,
    }),
  },
  {
    id: 'people',
    label: 'People',
    managersOnly: true,
    load: (search) => listUsers({ search, perPage: PER_GROUP }),
    toItem: (user) => ({
      id: `user-${user.id}`,
      title: user.name,
      subtitle: user.job_title ?? user.email ?? '',
      to: `${ROUTES.admin}?${new URLSearchParams({ tab: 'users', search: user.name })}`,
    }),
  },
]

export async function searchLoader({ request }) {
  const query = (new URL(request.url).searchParams.get('q') ?? '').trim().slice(0, MAX_QUERY_LENGTH)
  if (query.length < MIN_QUERY_LENGTH) return { query, groups: [] }

  const user = await loadCurrentUser()
  const groups = GROUPS.filter((group) => !group.managersOnly || user.canManage)
  const results = await Promise.all(groups.map((group) => optional(group.load(query))))

  return {
    query,
    groups: groups
      .map((group, index) => ({
        id: group.id,
        label: group.label,
        items: pageItems(results[index]).slice(0, PER_GROUP).map(group.toItem),
      }))
      .filter((group) => group.items.length > 0),
  }
}
