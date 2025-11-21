import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'

export function RoleSwitcher() {
  const { user, setUser } = useAuthStore((state) => state.auth)

  // Define test roles with different permissions
  const testRoles = [
    {
      name: 'Admin',
      permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'users:create', 'users:edit', 'users:delete', 'roles:read', 'roles:create', 'roles:edit', 'roles:delete', 'settings:read', 'settings:edit']
    },
    {
      name: 'Editor',
      permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'settings:read']
    },
    {
      name: 'Viewer',
      permissions: ['dashboard:read', 'tasks:read', 'users:read', 'settings:read']
    }
  ]

  const handleRoleChange = (roleName: string) => {
    const selectedRole = testRoles.find(role => role.name === roleName)
    if (selectedRole && user) {
      setUser({
        ...user,
        role: [roleName],
        permissions: selectedRole.permissions
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="secondary" size="sm">
          Current Role: {user?.role?.[0] || 'No Role'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {testRoles.map(role => (
          <DropdownMenuItem key={role.name} onClick={() => handleRoleChange(role.name)}>
            {role.name}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
