import { ReactNode } from 'react'
import { useAuthStore } from '@/stores/auth-store'
import { Permission } from '@/types/rbac'

interface PermissionGuardProps {
  permission: Permission | Permission[]
  requireAll?: boolean
  fallback?: ReactNode
  children: ReactNode
}

export function PermissionGuard({ 
  permission, 
  requireAll = false, 
  fallback = null, 
  children 
}: PermissionGuardProps) {
  const { auth } = useAuthStore()
  const hasPermission = requireAll 
    ? auth.hasAllPermissions(permission)
    : auth.hasAnyPermission(permission)

  return hasPermission ? <>{children}</> : <>{fallback}</>
}