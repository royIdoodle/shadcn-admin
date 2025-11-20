import { create } from 'zustand'
import { getCookie, setCookie, removeCookie } from '@/lib/cookies'
import { type User } from '@/features/users/data/schema'

const ACCESS_TOKEN = 'thisisjustarandomstring'
const CURRENT_USER = 'current_user'

interface AuthUser {
  accountNo: string
  email: string
  role: string[]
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
  currentUser: User | null
  setCurrentUser: (user: User | null) => void
}

export const useAuthStore = create<AuthState>()((set) => {
  const cookieState = getCookie(ACCESS_TOKEN)
  const initToken = cookieState ? JSON.parse(cookieState) : ''
  
  const userCookieState = getCookie(CURRENT_USER)
  const initUser = userCookieState ? JSON.parse(userCookieState) : {
    id: 'default-user-id',
    firstName: 'Default',
    lastName: 'User',
    username: 'defaultuser',
    email: 'default@example.com',
    phoneNumber: '+1234567890',
    role: 'admin', // 默认角色为管理员
    status: 'active' as const,
    createdAt: new Date(),
    updatedAt: new Date(),
  }
  
  return {
    auth: {
      user: null,
      setUser: (user) =>
        set((state) => ({ ...state, auth: { ...state.auth, user } })),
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
          removeCookie(CURRENT_USER)
          return {
            ...state,
            auth: { ...state.auth, user: null, accessToken: '' },
            currentUser: null,
          }
        }),
    },
    currentUser: initUser,
    setCurrentUser: (user) =>
      set((state) => {
        setCookie(CURRENT_USER, JSON.stringify(user))
        return { ...state, currentUser: user }
      }),
  }
})
