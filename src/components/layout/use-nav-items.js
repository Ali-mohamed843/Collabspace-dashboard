import { NAV_ITEMS } from '@/app/routes'
import { useCurrentUser } from '@/app/use-current-user'

export function useNavItems() {
  const user = useCurrentUser()
  return NAV_ITEMS.filter(
    (item) => (!item.managersOnly || user?.canManage) && (!item.adminOnly || user?.isAdmin),
  )
}
