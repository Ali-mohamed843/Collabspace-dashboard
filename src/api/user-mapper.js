import { toneForId } from '@/api/mappers'

const MANAGER_ROLES = new Set(['Administrator', 'Project Manager'])

export const toSessionUser = (payload) => {
  const user = payload?.user ?? payload
  const roles = user.roles ?? []
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: roles[0] ?? user.job_title ?? 'Member',
    roles,
    canManage: roles.some((role) => MANAGER_ROLES.has(role)),
    isAdmin: roles.includes('Administrator'),
    jobTitle: user.job_title ?? null,
    about: user.about ?? null,
    phone: user.phone ?? null,
    yearsOfExperience: user.years_of_experience ?? null,
    avatarUrl: user.avatar_url ?? null,
    status: user.available_status ?? user.status ?? null,
    currentProject: user.current_project?.name ?? null,
    createdAt: user.created_at ?? null,
    tone: toneForId(user.id),
  }
}
