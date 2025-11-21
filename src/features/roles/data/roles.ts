import { SYSTEM_ROLES, type Role } from '@/types/rbac'

// Mock roles data - in real app, this would come from API
export const rolesData: Role[] = [...SYSTEM_ROLES]

// Simulate API calls
export const getRoles = async (): Promise<Role[]> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...rolesData]), 300)
  })
}

export const getRole = async (id: string): Promise<Role | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const role = rolesData.find(r => r.id === id)
      resolve(role || null)
    }, 200)
  })
}

export const createRole = async (role: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<Role> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newRole: Role = {
        ...role,
        id: Date.now().toString(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      rolesData.push(newRole)
      resolve(newRole)
    }, 300)
  })
}

export const updateRole = async (id: string, role: Partial<Role>): Promise<Role | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = rolesData.findIndex(r => r.id === id)
      if (index === -1) {
        resolve(null)
        return
      }
      
      rolesData[index] = {
        ...rolesData[index],
        ...role,
        updatedAt: new Date(),
      }
      resolve(rolesData[index])
    }, 300)
  })
}

export const deleteRole = async (id: string): Promise<boolean> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const index = rolesData.findIndex(r => r.id === id)
      if (index === -1) {
        resolve(false)
        return
      }
      
      // Prevent deletion of system roles
      if (SYSTEM_ROLES.some(sr => sr.id === id)) {
        resolve(false)
        return
      }
      
      rolesData.splice(index, 1)
      resolve(true)
    }, 300)
  })
}