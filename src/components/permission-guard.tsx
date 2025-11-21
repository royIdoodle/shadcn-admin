import { useAuthStore } from '@/stores/auth-store'
import { ReactNode } from 'react'

interface PermissionGuardProps {
  children: ReactNode
  permission: string
  fallback?: ReactNode
}

export function PermissionGuard({ children, permission, fallback = null }: PermissionGuardProps) {
  const { user } = useAuthStore((state) => state.auth)

  // Check if user has the required permission
  const hasPermission = user?.role?.includes(permission) || false

  return hasPermission ? children : fallback
}
