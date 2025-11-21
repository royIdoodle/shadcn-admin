import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Switch } from '@/components/ui/switch'

export function Roles() {
  const [roles, setRoles] = useState([
    { id: '1', name: 'Admin', permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'users:create', 'users:edit', 'users:delete', 'roles:read', 'roles:create', 'roles:edit', 'roles:delete', 'settings:read', 'settings:edit'] },
    { id: '2', name: 'Editor', permissions: ['dashboard:read', 'tasks:read', 'tasks:create', 'tasks:edit', 'tasks:delete', 'users:read', 'settings:read'] },
    { id: '3', name: 'Viewer', permissions: ['dashboard:read', 'tasks:read', 'users:read', 'settings:read'] }
  ])

  const [newRoleName, setNewRoleName] = useState('')

  // List of all available permissions
  const allPermissions = [
    { group: 'Dashboard', name: 'Read', code: 'dashboard:read' },
    { group: 'Tasks', name: 'Read', code: 'tasks:read' },
    { group: 'Tasks', name: 'Create', code: 'tasks:create' },
    { group: 'Tasks', name: 'Edit', code: 'tasks:edit' },
    { group: 'Tasks', name: 'Delete', code: 'tasks:delete' },
    { group: 'Users', name: 'Read', code: 'users:read' },
    { group: 'Users', name: 'Create', code: 'users:create' },
    { group: 'Users', name: 'Edit', code: 'users:edit' },
    { group: 'Users', name: 'Delete', code: 'users:delete' },
    { group: 'Roles', name: 'Read', code: 'roles:read' },
    { group: 'Roles', name: 'Create', code: 'roles:create' },
    { group: 'Roles', name: 'Edit', code: 'roles:edit' },
    { group: 'Roles', name: 'Delete', code: 'roles:delete' },
    { group: 'Settings', name: 'Read', code: 'settings:read' },
    { group: 'Settings', name: 'Edit', code: 'settings:edit' }
  ]

  const handleAddRole = () => {
    if (newRoleName.trim()) {
      setRoles([
        ...roles,
        { id: (roles.length + 1).toString(), name: newRoleName.trim(), permissions: [] }
      ])
      setNewRoleName('')
    }
  }

  const handleTogglePermission = (roleId: string, permissionCode: string) => {
    setRoles(roles.map(role => {
      if (role.id === roleId) {
        if (role.permissions.includes(permissionCode)) {
          return { ...role, permissions: role.permissions.filter(p => p !== permissionCode) }
        } else {
          return { ...role, permissions: [...role.permissions, permissionCode] }
        }
      }
      return role
    }))
  }

  const handleDeleteRole = (roleId: string) => {
    setRoles(roles.filter(role => role.id !== roleId))
  }

  return (
    <div className='space-y-6'>
      <div className='flex items-center justify-between'>
        <h1 className='text-3xl font-bold'>Role Management</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Create New Role</CardTitle>
          <CardDescription>Add a new role to the system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='flex space-x-2'>
            <Input
              type='text'
              placeholder='Role name (e.g., Admin, Editor)'
              value={newRoleName}
              onChange={(e) => setNewRoleName(e.target.value)}
              className='flex-1'
            />
            <Button onClick={handleAddRole}>Create Role</Button>
          </div>
        </CardContent>
      </Card>

      <div className='space-y-4'>
        {roles.map(role => (
          <Card key={role.id} className='overflow-hidden'>
            <CardHeader className='bg-muted/50'>
              <div className='flex items-center justify-between'>
                <div>
                  <CardTitle>{role.name}</CardTitle>
                  <CardDescription>
                    {role.permissions.length} permissions assigned
                  </CardDescription>
                </div>
                <Button variant='destructive' size='sm' onClick={() => handleDeleteRole(role.id)}>
                  Delete
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className='border rounded-md'>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Module</TableHead>
                      <TableHead>Permission</TableHead>
                      <TableHead className='text-center'>Allowed</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {allPermissions.map(permission => (
                      <TableRow key={permission.code}>
                        <TableCell className='font-medium'>{permission.group}</TableCell>
                        <TableCell>{permission.name}</TableCell>
                        <TableCell className='text-center'>
                          <Switch
                            checked={role.permissions.includes(permission.code)}
                            onCheckedChange={(checked) => {
                              if (checked) {
                                handleTogglePermission(role.id, permission.code)
                              } else {
                                handleTogglePermission(role.id, permission.code)
                              }
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
