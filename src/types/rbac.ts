// RBAC (Role-Based Access Control) Types

export interface Permission {
  id: string
  name: string
  resource: string
  action: string
  description?: string
  createdAt?: Date
  updatedAt?: Date
}

export interface Role {
  id: string
  name: string
  description?: string
  permissions: Permission[]
  createdAt?: Date
  updatedAt?: Date
}

export interface UserWithPermissions {
  id: string
  accountNo: string
  email: string
  roles: Role[]
  permissions: Permission[] // Flattened permissions for easy access
  exp: number
}

// Permission resources and actions
export const RESOURCE_TYPES = {
  USERS: 'users',
  ROLES: 'roles',
  PERMISSIONS: 'permissions',
  TASKS: 'tasks',
  APPS: 'apps',
  CHATS: 'chats',
  SETTINGS: 'settings',
  DASHBOARD: 'dashboard',
} as const

export const PERMISSION_ACTIONS = {
  READ: 'read',
  WRITE: 'write',
  UPDATE: 'update',
  DELETE: 'delete',
  MANAGE: 'manage',
} as const

export type ResourceType = typeof RESOURCE_TYPES[keyof typeof RESOURCE_TYPES]
export type PermissionAction = typeof PERMISSION_ACTIONS[keyof typeof PERMISSION_ACTIONS]

// Predefined permissions for the system
export const SYSTEM_PERMISSIONS: Permission[] = [
  // Dashboard permissions
  { id: '1', name: 'dashboard:read', resource: RESOURCE_TYPES.DASHBOARD, action: PERMISSION_ACTIONS.READ, description: 'View dashboard' },
  
  // Users permissions
  { id: '2', name: 'users:read', resource: RESOURCE_TYPES.USERS, action: PERMISSION_ACTIONS.READ, description: 'View users' },
  { id: '3', name: 'users:write', resource: RESOURCE_TYPES.USERS, action: PERMISSION_ACTIONS.WRITE, description: 'Create users' },
  { id: '4', name: 'users:update', resource: RESOURCE_TYPES.USERS, action: PERMISSION_ACTIONS.UPDATE, description: 'Update users' },
  { id: '5', name: 'users:delete', resource: RESOURCE_TYPES.USERS, action: PERMISSION_ACTIONS.DELETE, description: 'Delete users' },
  { id: '6', name: 'users:manage', resource: RESOURCE_TYPES.USERS, action: PERMISSION_ACTIONS.MANAGE, description: 'Manage all users' },
  
  // Roles permissions
  { id: '7', name: 'roles:read', resource: RESOURCE_TYPES.ROLES, action: PERMISSION_ACTIONS.READ, description: 'View roles' },
  { id: '8', name: 'roles:write', resource: RESOURCE_TYPES.ROLES, action: PERMISSION_ACTIONS.WRITE, description: 'Create roles' },
  { id: '9', name: 'roles:update', resource: RESOURCE_TYPES.ROLES, action: PERMISSION_ACTIONS.UPDATE, description: 'Update roles' },
  { id: '10', name: 'roles:delete', resource: RESOURCE_TYPES.ROLES, action: PERMISSION_ACTIONS.DELETE, description: 'Delete roles' },
  { id: '11', name: 'roles:manage', resource: RESOURCE_TYPES.ROLES, action: PERMISSION_ACTIONS.MANAGE, description: 'Manage all roles' },
  
  // Tasks permissions
  { id: '12', name: 'tasks:read', resource: RESOURCE_TYPES.TASKS, action: PERMISSION_ACTIONS.READ, description: 'View tasks' },
  { id: '13', name: 'tasks:write', resource: RESOURCE_TYPES.TASKS, action: PERMISSION_ACTIONS.WRITE, description: 'Create tasks' },
  { id: '14', name: 'tasks:update', resource: RESOURCE_TYPES.TASKS, action: PERMISSION_ACTIONS.UPDATE, description: 'Update tasks' },
  { id: '15', name: 'tasks:delete', resource: RESOURCE_TYPES.TASKS, action: PERMISSION_ACTIONS.DELETE, description: 'Delete tasks' },
  
  // Apps permissions
  { id: '16', name: 'apps:read', resource: RESOURCE_TYPES.APPS, action: PERMISSION_ACTIONS.READ, description: 'View apps' },
  { id: '17', name: 'apps:write', resource: RESOURCE_TYPES.APPS, action: PERMISSION_ACTIONS.WRITE, description: 'Create apps' },
  { id: '18', name: 'apps:update', resource: RESOURCE_TYPES.APPS, action: PERMISSION_ACTIONS.UPDATE, description: 'Update apps' },
  { id: '19', name: 'apps:delete', resource: RESOURCE_TYPES.APPS, action: PERMISSION_ACTIONS.DELETE, description: 'Delete apps' },
  
  // Chats permissions
  { id: '20', name: 'chats:read', resource: RESOURCE_TYPES.CHATS, action: PERMISSION_ACTIONS.READ, description: 'View chats' },
  { id: '21', name: 'chats:write', resource: RESOURCE_TYPES.CHATS, action: PERMISSION_ACTIONS.WRITE, description: 'Create chats' },
  { id: '22', name: 'chats:update', resource: RESOURCE_TYPES.CHATS, action: PERMISSION_ACTIONS.UPDATE, description: 'Update chats' },
  { id: '23', name: 'chats:delete', resource: RESOURCE_TYPES.CHATS, action: PERMISSION_ACTIONS.DELETE, description: 'Delete chats' },
  
  // Settings permissions
  { id: '24', name: 'settings:read', resource: RESOURCE_TYPES.SETTINGS, action: PERMISSION_ACTIONS.READ, description: 'View settings' },
  { id: '25', name: 'settings:update', resource: RESOURCE_TYPES.SETTINGS, action: PERMISSION_ACTIONS.UPDATE, description: 'Update settings' },
]

// Predefined roles
export const SYSTEM_ROLES: Role[] = [
  {
    id: '1',
    name: 'Super Admin',
    description: 'Full system access',
    permissions: SYSTEM_PERMISSIONS, // All permissions
  },
  {
    id: '2',
    name: 'Admin',
    description: 'Administrative access',
    permissions: SYSTEM_PERMISSIONS.filter(p => 
      !p.name.startsWith('roles:') && p.name !== 'users:delete'
    ), // All except role management and user deletion
  },
  {
    id: '3',
    name: 'Manager',
    description: 'Management access',
    permissions: SYSTEM_PERMISSIONS.filter(p => 
      ['dashboard', 'users', 'tasks', 'apps', 'chats', 'settings'].includes(p.resource) &&
      !p.name.includes('delete') && !p.name.includes('manage')
    ),
  },
  {
    id: '4',
    name: 'User',
    description: 'Basic user access',
    permissions: SYSTEM_PERMISSIONS.filter(p => 
      ['dashboard', 'tasks', 'chats', 'settings'].includes(p.resource) &&
      p.action === 'read'
    ),
  },
]

// Helper functions
export const hasPermission = (userPermissions: Permission[], permissionName: string): boolean => {
  return userPermissions.some(p => p.name === permissionName)
}

export const hasAnyPermission = (userPermissions: Permission[], permissionNames: string[]): boolean => {
  return permissionNames.some(name => hasPermission(userPermissions, name))
}

export const hasAllPermissions = (userPermissions: Permission[], permissionNames: string[]): boolean => {
  return permissionNames.every(name => hasPermission(userPermissions, name))
}

export const getPermissionsByResource = (permissions: Permission[], resource: ResourceType): Permission[] => {
  return permissions.filter(p => p.resource === resource)
}

export const getPermissionsByAction = (permissions: Permission[], action: PermissionAction): Permission[] => {
  return permissions.filter(p => p.action === action)
}