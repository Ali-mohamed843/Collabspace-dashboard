export const PROJECT_STATUS = {
  active: { label: 'Active', tone: 'success' },
  'on-hold': { label: 'On hold', tone: 'warning' },
  done: { label: 'Done', tone: 'brand' },
}

const PROJECTS = [
  {
    id: 'p-alpha',
    name: 'Alpha',
    description:
      'Rebuild of the client onboarding portal with a new design system, faster sign-up and real-time status updates.',
    status: 'active',
    priority: 'high',
    startDate: '2025-10-01',
    deadline: '2026-01-15',
    memberIds: ['u-mohamed-salah', 'u-ramzy-khaled', 'u-sohaib-rady', 'u-mohamed-ahmed'],
  },
  {
    id: 'p-septioo',
    name: 'SeptiOo',
    description: 'Internal analytics workspace that merges sales, support and product dashboards.',
    status: 'active',
    priority: 'medium',
    startDate: '2025-09-15',
    deadline: '2026-02-01',
    memberIds: ['u-ali-mohamed', 'u-khaled-mousa', 'u-anas-mohamed', 'u-mohamed-salah'],
  },
  {
    id: 'p-nova',
    name: 'Nova',
    description: 'Mobile companion app for field teams with offline task lists and photo reports.',
    status: 'active',
    priority: 'high',
    startDate: '2025-11-01',
    deadline: '2026-03-20',
    memberIds: ['u-adham-mohamed', 'u-mahmoud-farrag', 'u-ramzy-khaled'],
  },
  {
    id: 'p-orbit',
    name: 'Orbit',
    description: 'Billing service migration to the new payments provider.',
    status: 'on-hold',
    priority: 'medium',
    startDate: '2025-08-10',
    deadline: '2025-12-30',
    memberIds: ['u-sohaib-rady', 'u-khaled-mousa'],
  },
  {
    id: 'p-pulse',
    name: 'Pulse',
    description: 'Customer feedback hub that collects survey and support insights in one view.',
    status: 'done',
    priority: 'low',
    startDate: '2025-06-01',
    deadline: '2025-11-20',
    memberIds: ['u-gaia-emam', 'u-mohamed-ahmed', 'u-anas-mohamed'],
  },
]

const PROJECTS_BY_ID = new Map(PROJECTS.map((project) => [project.id, project]))

export const getProjects = () => PROJECTS

export const getProject = (projectId) => PROJECTS_BY_ID.get(projectId)
