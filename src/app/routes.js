export const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  dashboardFiles: '/dashboard/files',
  dashboardOverview: (projectId) => `/dashboard/overview/${encodeURIComponent(projectId)}`,
  projects: '/projects',
  project: (projectId) => `/projects/${encodeURIComponent(projectId)}`,
  projectChart: (projectId, year) =>
    `/projects/${encodeURIComponent(projectId)}/chart?${new URLSearchParams({ year })}`,
  tasks: '/tasks',
  projectBoard: (projectId) => `/tasks?project=${encodeURIComponent(projectId)}`,
  chats: '/chats',
  chat: (chatId) => `/chats/${encodeURIComponent(chatId)}`,
  meetings: '/meetings',
  meeting: (meetingId) => `/meetings/${encodeURIComponent(meetingId)}`,
  meetingParticipants: (projectId) => `/meetings/participants/${encodeURIComponent(projectId)}`,
  reports: '/reports',
  teams: '/teams',
  team: (teamId) => `/teams/${encodeURIComponent(teamId)}`,
  admin: '/admin',
  reportsProgress: (projectId) => `/reports/progress/${encodeURIComponent(projectId)}`,
  reportsMember: (userId) => `/reports/members/${encodeURIComponent(userId)}`,
  profile: '/profile',
  editProfile: '/profile/edit',
  askAi: '/ask-ai',
  notifications: '/notifications',
  search: (query) => `/search?${new URLSearchParams({ q: query })}`,
  file: (fileId) => `/files/${encodeURIComponent(fileId)}`,
  fileDownload: (fileId) => `/files/${encodeURIComponent(fileId)}/download`,
  signIn: '/sign-in',
  signUp: '/sign-up',
  forgotPassword: '/forgot-password',
  googleStart: '/auth/google',
  googleCallback: '/auth/google/callback',
  signOut: '/sign-out',
}

export const ROUTE_IDS = {
  app: 'app',
}

const AUTH_PATHS = new Set([
  ROUTES.home,
  ROUTES.signIn,
  ROUTES.signUp,
  ROUTES.forgotPassword,
  ROUTES.googleStart,
  ROUTES.googleCallback,
  ROUTES.signOut,
])

const LOCAL_ORIGIN = 'https://collabspace.invalid'

export const safeNextPath = (value) => {
  if (typeof value !== 'string' || !value.startsWith('/')) return ROUTES.dashboard
  try {
    const url = new URL(value, LOCAL_ORIGIN)
    if (url.origin !== LOCAL_ORIGIN || AUTH_PATHS.has(url.pathname)) return ROUTES.dashboard
    return `${url.pathname}${url.search}`
  } catch {
    return ROUTES.dashboard
  }
}

export const signInPath = (nextPath) =>
  nextPath ? `${ROUTES.signIn}?${new URLSearchParams({ next: nextPath })}` : ROUTES.signIn

export const NAV_ITEMS = [
  { label: 'Dashboard', to: ROUTES.dashboard, end: false },
  { label: 'Projects', to: ROUTES.projects, end: false },
  { label: 'Tasks', to: ROUTES.tasks, end: false },
  { label: 'Chats', to: ROUTES.chats, end: false },
  { label: 'Meetings', to: ROUTES.meetings, end: false },
  { label: 'Teams', to: ROUTES.teams, end: false },
  { label: 'Reports', to: ROUTES.reports, end: false },
  { label: 'Admin', to: ROUTES.admin, end: false, adminOnly: true },
]
