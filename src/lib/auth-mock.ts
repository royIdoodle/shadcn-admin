import { SYSTEM_ROLES, type UserWithPermissions } from '@/types/rbac'

// Mock user data for demonstration
export const mockUsers = [
  {
    id: '1',
    accountNo: 'admin001',
    email: 'admin@example.com',
    roles: [SYSTEM_ROLES[0]], // Super Admin
    permissions: SYSTEM_ROLES[0].permissions,
    exp: Date.now() + 3600000, // 1 hour from now
  },
  {
    id: '2',
    accountNo: 'manager001',
    email: 'manager@example.com',
    roles: [SYSTEM_ROLES[2]], // Manager
    permissions: SYSTEM_ROLES[2].permissions,
    exp: Date.now() + 3600000,
  },
  {
    id: '3',
    accountNo: 'user001',
    email: 'user@example.com',
    roles: [SYSTEM_ROLES[3]], // User
    permissions: SYSTEM_ROLES[3].permissions,
    exp: Date.now() + 3600000,
  },
]

export const simulateLogin = (email: string): UserWithPermissions | null => {
  const user = mockUsers.find(u => u.email === email)
  return user ? { ...user } : null
}