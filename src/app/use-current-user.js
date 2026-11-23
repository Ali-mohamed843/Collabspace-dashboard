import { useRouteLoaderData } from 'react-router'
import { ROUTE_IDS } from '@/app/routes'

export const useCurrentUser = () => useRouteLoaderData(ROUTE_IDS.app)
