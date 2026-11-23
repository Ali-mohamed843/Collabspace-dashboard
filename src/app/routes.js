export const ROUTES = {
  home: '/',
  dashboard: '/dashboard',
  projects: '/projects',
  project: (projectId) => `/projects/${projectId}`,
  tasks: '/tasks',
  chats: '/chats',
  chat: (chatId) => `/chats/${chatId}`,
  meetings: '/meetings',
  meeting: (meetingId) => `/meetings/${meetingId}`,
  reports: '/reports',
  profile: '/profile',
  askAi: '/ask-ai',
  signIn: '/sign-in',
  signUp: '/sign-up',
}

export const NAV_ITEMS = [
  { label: 'Dashboard', to: ROUTES.dashboard, end: true },
  { label: 'Projects', to: ROUTES.projects, end: false },
  { label: 'Tasks', to: ROUTES.tasks, end: false },
  { label: 'Chats', to: ROUTES.chats, end: false },
  { label: 'Meetings', to: ROUTES.meetings, end: false },
  { label: 'Reports', to: ROUTES.reports, end: false },
]
