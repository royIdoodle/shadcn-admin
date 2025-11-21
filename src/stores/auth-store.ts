import { create } from 'zustand'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'
import { SYSTEM_ROLES, type Permission, type Role, type UserWithPermissions } from '@/types/rbac'

const ACCESS_TOKEN = 'thisisjustarandomstring'

interface AuthState {
  auth: {
    user: UserWithPermissions | null
    setUser: (user: UserWithPermissions | null) => void
    accessToken: string
    setAccessToken: (accessToken: string) => void
    resetAccessToken: () => void
    reset: () => void
    // RBAC methods
    hasPermission: (permission: string) => boolean
    hasAnyPermission: (permissions: string[]) => boolean
    hasAllPermissions: (permissions: string[]) => boolean
    getUserPermissions: () => Permission[]
    getUserRoles: () => Role[]
  }
}

export const useAuthStore = create<AuthState>()((set, get) => {
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''
  
  // Helper function to flatten permissions from roles
  const getFlattenedPermissions = (roles: Role[]): Permission[] => {
    const permissionMap = new Map<string, Permission>()
    roles.forEach(role => {
      role.permissions.forEach(permission => {
        permissionMap.set(permission.id, permission)
      })
    })
    return Array.from(permissionMap.values())
  }

  return {
    auth: {
      user: null,
      setUser: (user) =>
        set((state) => ({ 
          ...state, 
          auth: { 
            ...state.auth, 
            user: user ? {
              ...user,
              permissions: user.roles ? getFlattenedPermissions(user.roles) : user.permissions || []
            } : null 
          } 
        })),
      accessToken: initToken,
      setAccessToken: (accessToken) =>
        set((state) => {
          setCookie(ACCESS_TOKEN, JSON.stringify(accessToken))
          return { ...state, auth: { ...state.auth, accessToken } }
        }),
      resetAccessToken: () =>
        set((state) => {
          removeCookie(ACCESS_TOKEN)
          return { ...state, auth: { ...state.auth, accessToken: '' } }
        }),
      reset: () =>
        set((state) => {
          removeCookie(ACCESS_TOKEN)
          return {
            ...state,
            auth: { ...state.auth, user: null, accessToken: '' },
          }
        }),
      // RBAC methods
      hasPermission: (permission) => {
        const user = get().auth.user
        if (!user) return false
        return user.permissions.some(p => p.name === permission)
      },
      hasAnyPermission: (permissions) => {
        const user = get().auth.user
        if (!user) return false
        return permissions.some(permission => 
          user.permissions.some(p => p.name === permission)
        )
      },
      hasAllPermissions: (permissions) => {
        const user = get().auth.user
        if (!user) return false
        return permissions.every(permission => 
          user.permissions.some(p => p.name === permission)
        )
      },
      getUserPermissions: () => {
        const user = get().auth.user
        return user?.permissions || []
      },
      getUserRoles: () => {
        const user = get().auth.user
        return user?.roles || []
      },
    },
  }
})
