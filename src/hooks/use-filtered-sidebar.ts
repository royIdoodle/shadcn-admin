import { sidebarData } from '@/components/layout/data/sidebar-data'
import { useAuthStore } from '@/stores/auth-store'
import { Permission } from '@/types/rbac'

// Define required permissions for each navigation item
const NAVIGATION_PERMISSIONS: Record<string, Permission[]> = {
  '/': [], // Dashboard - no permissions required
  '/tasks': ['tasks:read'],
  '/chats': ['chats:read'],
  '/apps': ['apps:read'],
  '/users': ['users:read'],
  '/settings': ['settings:read'],
  '/settings/account': ['settings:read'],
  '/settings/appearance': ['settings:read'],
  '/settings/notifications': ['settings:read'],
  '/settings/display': ['settings:read'],
  '/settings/error-example': ['settings:read'],
  '/help-center': ['help-center:read'],
}

export function useFilteredSidebarData() {
  const { auth } = useAuthStore()

  const hasRequiredPermissions = (permissions: Permission[]): boolean => {
    if (permissions.length === 0) return true
    return auth.hasAnyPermission(permissions)
  }

  const filterNavItems = (items: any[]): any[] => {
    return items.filter(item => {
      if (item.items) {
        // Has sub-items
        const filteredSubItems = filterNavItems(item.items)
        return filteredSubItems.length > 0
      } else if (item.url) {
        // Check permissions for this item
        const requiredPermissions = NAVIGATION_PERMISSIONS[item.url] || []
        return hasRequiredPermissions(requiredPermissions)
      }
      return true // Keep items without URL
    }).map(item => ({
      ...item,
      items: item.items ? filterNavItems(item.items) : undefined
    }))
  }

  const filteredNavGroups = sidebarData.navGroups.map(group => ({
    ...group,
    items: filterNavItems(group.items)
  })).filter(group => group.items.length > 0)

  return {
    ...sidebarData,
    navGroups: filteredNavGroups
  }
}