import { useNavigate } from '@tanstack/react-router'
import { useEffect, type ReactNode } from 'react'
import { useUserPermission } from '@/lib/permissions'
import { useAuthStore } from '@/stores/auth-store'

interface ProtectedRouteProps {
  children: ReactNode
  requiredPath: string
  fallbackPath?: string
}

export function ProtectedRoute({ 
  children, 
  requiredPath, 
  fallbackPath = '/401' 
}: ProtectedRouteProps) {
  const navigate = useNavigate()
  const { currentUser } = useAuthStore()
  const hasPermission = useUserPermission(currentUser, requiredPath)

  useEffect(() => {
    if (!hasPermission) {
      navigate({ to: fallbackPath })
    }
  }, [hasPermission, navigate, fallbackPath])

  // 如果没有权限，不渲染子组件
  if (!hasPermission) {
    return null
  }

  return <>{children}</>
}