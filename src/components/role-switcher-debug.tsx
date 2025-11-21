import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Users, UserCheck, UserCog, Shield } from 'lucide-react'
import { useAuthStore } from '@/stores/auth-store'
import { SYSTEM_ROLES, type Role } from '@/types/rbac'
import { mockUsers } from '@/lib/auth-mock'

const roleIcons = {
  'Super Admin': Shield,
  'Admin': UserCog,
  'Manager': UserCheck,
  'User': Users,
}

export function RoleSwitcherDebug() {
  const { auth } = useAuthStore()
  const [isOpen, setIsOpen] = useState(false)

  const currentUser = auth.user
  const currentRole = currentUser?.roles[0]?.name || 'Guest'

  const handleRoleSwitch = (role: Role) => {
    // Find a mock user with this role
    const userWithRole = mockUsers.find(user => 
      user.roles.some(r => r.id === role.id)
    )

    if (userWithRole) {
      // Create a new user object with the selected role
      const newUser = {
        ...userWithRole,
        roles: [role],
        permissions: role.permissions
      }

      auth.setUser(newUser)
      setIsOpen(false)
      
      // Force a page reload to ensure all components re-render with new permissions
      setTimeout(() => {
        window.location.reload()
      }, 100)
    }
  }

  if (!currentUser) {
    return (
      <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2">
            <Users className="h-4 w-4" />
            Guest Mode
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-64">
          <DropdownMenuLabel>Debug Role Switcher</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <div className="px-2 py-2 text-xs text-muted-foreground">
            Please log in first to use role switching
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  const IconComponent = roleIcons[currentRole as keyof typeof roleIcons] || Users

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 border-blue-200 bg-blue-50 hover:bg-blue-100">
          <IconComponent className="h-4 w-4 text-blue-600" />
          <span className="text-blue-700 font-medium">{currentRole}</span>
          <span className="text-xs text-blue-500">DEBUG</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Debug Role Switcher</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <div className="px-2 py-1 text-xs text-muted-foreground">
          Current: {currentUser.email}
        </div>
        
        <DropdownMenuSeparator />
        
        {SYSTEM_ROLES.map((role) => {
          const Icon = roleIcons[role.name as keyof typeof roleIcons] || Users
          const isCurrentRole = currentUser.roles.some(r => r.id === role.id)
          
          return (
            <DropdownMenuItem
              key={role.id}
              onClick={() => handleRoleSwitch(role)}
              className={`gap-2 ${isCurrentRole ? 'bg-blue-100 text-blue-700' : ''}`}
            >
              <Icon className="h-4 w-4" />
              <span className="flex-1">{role.name}</span>
              {isCurrentRole && <span className="text-xs text-blue-500">Current</span>}
            </DropdownMenuItem>
          )
        })}
        
        <DropdownMenuSeparator />
        <div className="px-2 py-2 text-xs text-muted-foreground">
          <strong>Note:</strong> This is a debug tool for testing different permission levels. Changes are temporary and will reset on page reload.
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}