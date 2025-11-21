import { create } from 'zustand'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'

const ACCESS_TOKEN = 'thisisjustarandomstring'

interface AuthUser {
  id?: string
  name?: string
  accountNo: string
  email: string
  avatar?: string
  role: string[]
  permissions: string[]
  exp: number
}

interface AuthState {
  auth: {
    user: AuthUser | null
    setUser: (user: AuthUser | null) => void
    accessToken: string
    setAccessToken: (accessToken: string) => void
    resetAccessToken: () => void
    reset: () => void
  }
}

export const useAuthStore = create<AuthState>()((set) => {
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''
  return {
    auth: {
      user: {
        id: '1',
        name: 'Test User',
        accountNo: '123',
        email: 'test@example.com',
        avatar: 'https://picsum.photos/id/64/100/100',
        role: ['admin'],
        permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'users:create', 'users:edit', 'users:delete', 'roles:read', 'roles:create', 'roles:edit', 'roles:delete', 'settings:read', 'settings:edit'],
        exp: Date.now() + 24 * 60 * 60 * 1000 // 1 day from now
      },
      setUser: (user) =>
        set((state) => ({ ...state, auth: { ...state.auth, user } })),
      accessToken: 'mock-access-token',
      setAccessToken: (accessToken) =>
        set((state) => {
          setCookie(ACCESS_TOKEN, JSON.stringify(accessToken))
          // Simulate loading user permissions after setting access token
          if (accessToken) {
            // This is a mock implementation
            const user: AuthUser = {
              accountNo: '123',
              email: 'user@example.com',
              role: ['admin'],
              permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'users:create', 'users:edit', 'users:delete', 'roles:read', 'roles:create', 'roles:edit', 'roles:delete', 'settings:read', 'settings:edit'],
              exp: Date.now() + 3600000 // 1 hour
            }
            set({ ...state, auth: { ...state.auth, user } })
          }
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
    },
  }
})
