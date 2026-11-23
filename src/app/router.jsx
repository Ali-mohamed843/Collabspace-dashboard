import { createBrowserRouter, redirect } from 'react-router'
import { AppLayout } from '@/app/AppLayout'
import { AuthLayout } from '@/app/AuthLayout'
import { NotFoundPage } from '@/app/NotFoundPage'
import { RouteFallback } from '@/app/RouteFallback'
import { ROUTES } from '@/app/routes'

const PAGES = {
  dashboard: () => import('@/features/dashboard/DashboardPage'),
  projects: () => import('@/features/projects/ProjectsPage'),
  project: () => import('@/features/projects/ProjectDetailPage'),
  tasks: () => import('@/features/tasks/TasksPage'),
  chats: () => import('@/features/chats/ChatsPage'),
  meetings: () => import('@/features/meetings/MeetingsPage'),
  meeting: () => import('@/features/meetings/MeetingDetailPage'),
  reports: () => import('@/features/reports/ReportsPage'),
  profile: () => import('@/features/profile/ProfilePage'),
  askAi: () => import('@/features/ask-ai/AskAiPage'),
  signIn: () => import('@/features/auth/SignInPage'),
  signUp: () => import('@/features/auth/SignUpPage'),
}

const lazyPage = (load, exportName) => async () => ({
  Component: (await load())[exportName],
})

export const prefetchPages = () => Promise.all(Object.values(PAGES).map((load) => load()))

export const router = createBrowserRouter([
  {
    path: ROUTES.home,
    loader: () => redirect(ROUTES.signIn),
    HydrateFallback: RouteFallback,
  },
  {
    Component: AuthLayout,
    HydrateFallback: RouteFallback,
    children: [
      { path: 'sign-in', lazy: lazyPage(PAGES.signIn, 'SignInPage') },
      { path: 'sign-up', lazy: lazyPage(PAGES.signUp, 'SignUpPage') },
    ],
  },
  {
    Component: AppLayout,
    HydrateFallback: RouteFallback,
    children: [
      { path: 'dashboard', lazy: lazyPage(PAGES.dashboard, 'DashboardPage') },
      { path: 'projects', lazy: lazyPage(PAGES.projects, 'ProjectsPage') },
      { path: 'projects/:projectId', lazy: lazyPage(PAGES.project, 'ProjectDetailPage') },
      { path: 'tasks', lazy: lazyPage(PAGES.tasks, 'TasksPage') },
      { path: 'chats/:chatId?', lazy: lazyPage(PAGES.chats, 'ChatsPage') },
      { path: 'meetings', lazy: lazyPage(PAGES.meetings, 'MeetingsPage') },
      { path: 'meetings/:meetingId', lazy: lazyPage(PAGES.meeting, 'MeetingDetailPage') },
      { path: 'reports', lazy: lazyPage(PAGES.reports, 'ReportsPage') },
      { path: 'profile', lazy: lazyPage(PAGES.profile, 'ProfilePage') },
      { path: 'ask-ai', lazy: lazyPage(PAGES.askAi, 'AskAiPage') },
      { path: '*', Component: NotFoundPage },
    ],
  },
])
