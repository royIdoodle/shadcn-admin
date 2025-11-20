import { ReactNode } from 'react'
import { Navigate } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/auth-store'
import { hasPermission } from '@/lib/permissions'

interface PermissionGuardProps {
  children: ReactNode
  requiredPath: string
}

export function PermissionGuard({ children, requiredPath }: PermissionGuardProps) {
  const { currentUser } = useAuthStore()
  
  if (!currentUser) {
    // 如果用户未登录，重定向到首页
    // 注意：这种情况理论上不应该发生，因为我们在main.tsx中已经初始化了默认用户
    return <Navigate to="/" />
  }
  
  if (!hasPermission(currentUser.role, requiredPath)) {
    // 如果用户没有权限访问该页面，重定向到401页面
    return <Navigate to="/401" />
  }
  
  return <>{children}</>
}