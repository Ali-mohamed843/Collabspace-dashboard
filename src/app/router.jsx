import { createBrowserRouter } from 'react-router'
import { AppLayout } from '@/app/AppLayout'
import { AuthLayout } from '@/app/AuthLayout'
import { NotFoundPage } from '@/app/NotFoundPage'
import { PageError } from '@/app/PageError'
import { RouteError } from '@/app/RouteError'
import { RouteFallback } from '@/app/RouteFallback'
import { fileDeleteAction, fileDownloadAction } from '@/app/file-routes'
import { notificationsAction, notificationsLoader } from '@/app/notification-routes'
import { searchLoader } from '@/app/search-routes'
import { ROUTE_IDS, ROUTES } from '@/app/routes'
import {
  redirectIfSignedIn,
  requireUser,
  rootLoader,
  signOutAction,
  signOutLoader,
  withSession,
} from '@/app/session-routes'

const PAGES = {
  dashboard: () => import('@/features/dashboard/DashboardPage'),
  dashboardFiles: () => import('@/features/dashboard/DashboardFilesPage'),
  projects: () => import('@/features/projects/ProjectsPage'),
  project: () => import('@/features/projects/ProjectDetailPage'),
  tasks: () => import('@/features/tasks/TasksPage'),
  chats: () => import('@/features/chats/ChatsPage'),
  meetings: () => import('@/features/meetings/MeetingsPage'),
  meeting: () => import('@/features/meetings/MeetingDetailPage'),
  reports: () => import('@/features/reports/ReportsPage'),
  profile: () => import('@/features/profile/ProfilePage'),
  editProfile: () => import('@/features/profile/EditProfilePage'),
  askAi: () => import('@/features/ask-ai/AskAiPage'),
  teams: () => import('@/features/teams/TeamsPage'),
  team: () => import('@/features/teams/TeamDetailPage'),
  admin: () => import('@/features/admin/AdminPage'),
  signIn: () => import('@/features/auth/SignInPage'),
  signUp: () => import('@/features/auth/SignUpPage'),
  forgotPassword: () => import('@/features/auth/ForgotPasswordPage'),
  googleCallback: () => import('@/features/auth/GoogleCallbackPage'),
}

const loadAuthActions = () => import('@/features/auth/auth-actions')
const loadAuthLoaders = () => import('@/features/auth/auth-loaders')
const loadDashboardLoaders = () => import('@/features/dashboard/dashboard-loaders')
const loadProjectsLoaders = () => import('@/features/projects/projects-loaders')
const loadProjectsActions = () => import('@/features/projects/projects-actions')
const loadTasksLoaders = () => import('@/features/tasks/tasks-loaders')
const loadTasksActions = () => import('@/features/tasks/tasks-actions')
const loadMeetingsLoaders = () => import('@/features/meetings/meetings-loaders')
const loadMeetingsActions = () => import('@/features/meetings/meetings-actions')
const loadChatsLoaders = () => import('@/features/chats/chats-loaders')
const loadChatsActions = () => import('@/features/chats/chats-actions')
const loadProfileLoaders = () => import('@/features/profile/profile-loaders')
const loadProfileActions = () => import('@/features/profile/profile-actions')
const loadReportsLoaders = () => import('@/features/reports/reports-loaders')
const loadAskAiLoaders = () => import('@/features/ask-ai/ask-ai-loaders')
const loadAskAiActions = () => import('@/features/ask-ai/ask-ai-actions')
const loadTeamsLoaders = () => import('@/features/teams/teams-loaders')
const loadTeamsActions = () => import('@/features/teams/teams-actions')
const loadAdminLoaders = () => import('@/features/admin/admin-loaders')
const loadAdminActions = () => import('@/features/admin/admin-actions')

const lazyPage = (load, exportName) => async () => ({
  Component: (await load())[exportName],
})

const revalidateOnPathOrSubmit = ({ currentUrl, nextUrl, formMethod, defaultShouldRevalidate }) =>
  formMethod ? defaultShouldRevalidate : currentUrl.pathname !== nextUrl.pathname

const lazyModuleFunction = (load, exportName) => async (args) => (await load())[exportName](args)

const ROUTE_MODULES = [
  loadAuthActions,
  loadAuthLoaders,
  loadDashboardLoaders,
  loadProjectsLoaders,
  loadProjectsActions,
  loadTasksLoaders,
  loadTasksActions,
  loadMeetingsLoaders,
  loadMeetingsActions,
  loadChatsLoaders,
  loadChatsActions,
  loadProfileLoaders,
  loadProfileActions,
  loadReportsLoaders,
  loadAskAiLoaders,
  loadAskAiActions,
  loadTeamsLoaders,
  loadTeamsActions,
  loadAdminLoaders,
  loadAdminActions,
]

export const prefetchPages = () =>
  Promise.all([...Object.values(PAGES), ...ROUTE_MODULES].map((load) => load()))

const keepDataAfterInvalidForm = (routes) =>
  routes.map((route) => ({
    ...route,
    shouldRevalidate: (args) => {
      if (args.actionResult?.validationOnly) return false
      return route.shouldRevalidate ? route.shouldRevalidate(args) : args.defaultShouldRevalidate
    },
    ...(route.children ? { children: keepDataAfterInvalidForm(route.children) } : {}),
  }))

export const router = createBrowserRouter(
  keepDataAfterInvalidForm([
    {
      path: ROUTES.home,
      loader: rootLoader,
      HydrateFallback: RouteFallback,
    },
    {
      path: ROUTES.signOut,
      loader: signOutLoader,
      action: signOutAction,
    },
    {
      Component: AuthLayout,
      loader: redirectIfSignedIn,
      HydrateFallback: RouteFallback,
      ErrorBoundary: RouteError,
      children: [
        {
          path: 'sign-in',
          lazy: lazyPage(PAGES.signIn, 'SignInPage'),
          action: lazyModuleFunction(loadAuthActions, 'signInAction'),
        },
        {
          path: 'sign-up',
          lazy: lazyPage(PAGES.signUp, 'SignUpPage'),
          action: lazyModuleFunction(loadAuthActions, 'signUpAction'),
        },
        {
          path: 'forgot-password',
          lazy: lazyPage(PAGES.forgotPassword, 'ForgotPasswordPage'),
          action: lazyModuleFunction(loadAuthActions, 'passwordResetAction'),
        },
        {
          path: 'auth/google',
          action: lazyModuleFunction(loadAuthActions, 'googleStartAction'),
        },
        {
          path: 'auth/google/callback',
          lazy: lazyPage(PAGES.googleCallback, 'GoogleCallbackPage'),
          loader: lazyModuleFunction(loadAuthLoaders, 'googleCallbackLoader'),
        },
      ],
    },
    {
      id: ROUTE_IDS.app,
      Component: AppLayout,
      loader: requireUser,
      HydrateFallback: RouteFallback,
      ErrorBoundary: RouteError,
      children: [
        {
          path: 'dashboard',
          lazy: lazyPage(PAGES.dashboard, 'DashboardPage'),
          loader: withSession(lazyModuleFunction(loadDashboardLoaders, 'dashboardLoader')),
          ErrorBoundary: PageError,
        },
        {
          path: 'dashboard/files',
          lazy: lazyPage(PAGES.dashboardFiles, 'DashboardFilesPage'),
          loader: withSession(lazyModuleFunction(loadDashboardLoaders, 'dashboardFilesLoader')),
          ErrorBoundary: PageError,
        },
        {
          path: 'projects/:projectId/chart',
          loader: withSession(lazyModuleFunction(loadProjectsLoaders, 'projectChartLoader')),
        },
        {
          path: 'dashboard/overview/:projectId',
          loader: withSession(lazyModuleFunction(loadDashboardLoaders, 'projectOverviewLoader')),
        },
        {
          path: 'projects',
          lazy: lazyPage(PAGES.projects, 'ProjectsPage'),
          loader: withSession(lazyModuleFunction(loadProjectsLoaders, 'projectsLoader')),
          action: withSession(lazyModuleFunction(loadProjectsActions, 'projectsAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'projects/:projectId',
          lazy: lazyPage(PAGES.project, 'ProjectDetailPage'),
          loader: withSession(lazyModuleFunction(loadProjectsLoaders, 'projectDetailLoader')),
          shouldRevalidate: revalidateOnPathOrSubmit,
          action: withSession(lazyModuleFunction(loadProjectsActions, 'projectDetailAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'tasks',
          lazy: lazyPage(PAGES.tasks, 'TasksPage'),
          loader: withSession(lazyModuleFunction(loadTasksLoaders, 'tasksLoader')),
          action: withSession(lazyModuleFunction(loadTasksActions, 'tasksAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'chats/:chatId?',
          lazy: lazyPage(PAGES.chats, 'ChatsPage'),
          loader: withSession(lazyModuleFunction(loadChatsLoaders, 'chatsLoader')),
          action: withSession(lazyModuleFunction(loadChatsActions, 'chatsAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'meetings',
          lazy: lazyPage(PAGES.meetings, 'MeetingsPage'),
          loader: withSession(lazyModuleFunction(loadMeetingsLoaders, 'meetingsLoader')),
          action: withSession(lazyModuleFunction(loadMeetingsActions, 'meetingsAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'meetings/participants/:projectId',
          loader: withSession(lazyModuleFunction(loadMeetingsLoaders, 'participantsLoader')),
        },
        {
          path: 'meetings/:meetingId',
          lazy: lazyPage(PAGES.meeting, 'MeetingDetailPage'),
          loader: withSession(lazyModuleFunction(loadMeetingsLoaders, 'meetingDetailLoader')),
          action: withSession(lazyModuleFunction(loadMeetingsActions, 'meetingDetailAction')),
          shouldRevalidate: revalidateOnPathOrSubmit,
          ErrorBoundary: PageError,
        },
        {
          path: 'reports',
          lazy: lazyPage(PAGES.reports, 'ReportsPage'),
          loader: withSession(lazyModuleFunction(loadReportsLoaders, 'reportsLoader')),
          ErrorBoundary: PageError,
        },
        {
          path: 'teams',
          lazy: lazyPage(PAGES.teams, 'TeamsPage'),
          loader: withSession(lazyModuleFunction(loadTeamsLoaders, 'teamsLoader')),
          action: withSession(lazyModuleFunction(loadTeamsActions, 'teamsAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'teams/:teamId',
          lazy: lazyPage(PAGES.team, 'TeamDetailPage'),
          loader: withSession(lazyModuleFunction(loadTeamsLoaders, 'teamDetailLoader')),
          action: withSession(lazyModuleFunction(loadTeamsActions, 'teamDetailAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'admin',
          lazy: lazyPage(PAGES.admin, 'AdminPage'),
          loader: withSession(lazyModuleFunction(loadAdminLoaders, 'adminLoader')),
          action: withSession(lazyModuleFunction(loadAdminActions, 'adminAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'reports/progress/:projectId',
          loader: withSession(lazyModuleFunction(loadReportsLoaders, 'projectProgressLoader')),
        },
        {
          path: 'reports/members/:userId',
          loader: withSession(lazyModuleFunction(loadReportsLoaders, 'memberReportLoader')),
        },
        {
          path: 'profile',
          lazy: lazyPage(PAGES.profile, 'ProfilePage'),
          loader: withSession(lazyModuleFunction(loadProfileLoaders, 'profileLoader')),
          shouldRevalidate: revalidateOnPathOrSubmit,
          ErrorBoundary: PageError,
        },
        {
          path: 'profile/edit',
          lazy: lazyPage(PAGES.editProfile, 'EditProfilePage'),
          loader: withSession(lazyModuleFunction(loadProfileLoaders, 'editProfileLoader')),
          action: withSession(lazyModuleFunction(loadProfileActions, 'profileAction')),
          ErrorBoundary: PageError,
        },
        {
          path: 'ask-ai',
          lazy: lazyPage(PAGES.askAi, 'AskAiPage'),
          loader: withSession(lazyModuleFunction(loadAskAiLoaders, 'askAiLoader')),
          action: withSession(lazyModuleFunction(loadAskAiActions, 'askAiAction')),
          shouldRevalidate: revalidateOnPathOrSubmit,
          ErrorBoundary: PageError,
        },
        { path: 'search', loader: withSession(searchLoader) },
        {
          path: 'notifications',
          loader: withSession(notificationsLoader),
          action: withSession(notificationsAction),
        },
        { path: 'files/:fileId/download', action: withSession(fileDownloadAction) },
        { path: 'files/:fileId', action: withSession(fileDeleteAction) },
        { path: '*', Component: NotFoundPage },
      ],
    },
  ]),
)
