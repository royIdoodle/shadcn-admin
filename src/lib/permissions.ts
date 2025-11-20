import { type User } from '@/features/users/data/schema'

// 定义用户角色类型
export type UserRole = 'admin' | 'expert' | 'reviewer'

// 定义页面路径类型
export type PagePath = string

// 定义角色权限映射
export const rolePermissions: Record<UserRole, PagePath[]> = {
  admin: [
    '/',
    '/tasks',
    '/apps',
    '/chats',
    '/users',
    '/settings',
    '/settings/account',
    '/settings/appearance',
    '/settings/notifications',
    '/settings/display',
    '/help-center',
    // Clerk相关路由
    '/clerk/sign-in',
    '/clerk/sign-up',
    '/clerk/user-management',
  ],
  expert: [
    '/tasks',
  ],
  reviewer: [
    '/tasks',
    '/apps',
  ],
}

// 检查用户是否有权限访问指定页面
export function hasPermission(userRoles: UserRole | UserRole[], pagePath: PagePath): boolean {
  // 将单个角色转换为数组以便统一处理
  const roles = Array.isArray(userRoles) ? userRoles : [userRoles]
  
  // 检查用户是否有任何一个角色具有访问权限
  return roles.some(role => {
    const allowedPaths = rolePermissions[role] || []
    return allowedPaths.some(path => pagePath.startsWith(path))
  })
}

// 检查用户是否有权限访问指定页面的Hook
export function useUserPermission(user: User | null, pagePath: PagePath): boolean {
  if (!user) return false
  
  // 处理user.role可能是string或string[]的情况
  const userRoles = Array.isArray(user.role) ? user.role : [user.role]
  return hasPermission(userRoles as UserRole[], pagePath)
}

// 获取用户可访问的侧边栏导航项
export function getAccessibleNavItems(userRoles: UserRole | UserRole[], allNavItems: any[]): any[] {
  // 将单个角色转换为数组以便统一处理
  const roles = Array.isArray(userRoles) ? userRoles : [userRoles]
  
  // 获取用户所有角色允许访问的路径
  const allowedPaths = roles.reduce((paths, role) => {
    return [...paths, ...(rolePermissions[role] || [])]
  }, [] as PagePath[])
  
  // 去重
  const uniqueAllowedPaths = Array.from(new Set(allowedPaths))
  
  const filterNavItems = (items: any[]): any[] => {
    return items.filter(item => {
      if (item.url) {
        return uniqueAllowedPaths.some(path => item.url.startsWith(path))
      }
      
      if (item.items) {
        item.items = filterNavItems(item.items)
        return item.items.length > 0
      }
      
      return true
    })
  }
  
  return filterNavItems(allNavItems)
}