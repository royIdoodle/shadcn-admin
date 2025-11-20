import { useAuthStore } from '@/stores/auth-store'
import type { User } from '@/features/users/data/schema'

// 定义用户角色类型
type UserRole = User['role']

// 定义每个角色可以访问的路由
const roleRoutes: Record<UserRole, string[]> = {
  admin: ['/', '/users', '/tasks', '/apps', '/settings'],
  expert: ['/', '/tasks'],
  auditor: ['/', '/tasks', '/apps'],
}

// 定义每个角色可以执行的操作
const roleActions: Record<UserRole, string[]> = {
  admin: ['edit', 'delete', 'invite', 'assign-role'],
  expert: [],
  auditor: [],
}

export function usePermission() {
  const { user } = useAuthStore((state) => state.auth)

  // 检查用户是否有权限访问某个路由
  const hasPermission = (route: string) => {
    if (!user) return false
    
    const allowedRoutes = roleRoutes[user.role] || []
    // 检查是否是根路由
    if (route === '/') {
      return allowedRoutes.includes('/')
    }
    // 检查是否是子路由
    return allowedRoutes.some((allowedRoute) => 
      allowedRoute !== '/' && route.startsWith(allowedRoute)
    )
  }

  // 检查用户是否有权限执行某个操作
  const canDo = (action: string) => {
    if (!user) return false
    
    const allowedActions = roleActions[user.role] || []
    return allowedActions.includes(action)
  }

  // 获取用户可以访问的所有路由
  const getAccessibleRoutes = () => {
    if (!user) return []
    return roleRoutes[user.role] || []
  }

  return {
    hasPermission,
    canDo,
    getAccessibleRoutes,
    userRole: user?.role,
  }
}