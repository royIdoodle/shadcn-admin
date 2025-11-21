import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { PermissionGuard } from '@/components/permission-guard'
import { useAuthStore } from '@/stores/auth-store'
import { SYSTEM_PERMISSIONS } from '@/types/rbac'

export function RBACTestDemo() {
  const { auth } = useAuthStore()

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>RBAC System Demo</CardTitle>
          <CardDescription>
            Test different permission levels and see how the system works
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4">
            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Current User Info</h4>
              <div className="text-sm space-y-1">
                <p><strong>Email:</strong> {auth.user?.email || 'Not logged in'}</p>
                <p><strong>Account:</strong> {auth.user?.accountNo || 'N/A'}</p>
                <p><strong>Roles:</strong> {auth.user?.roles.map(r => r.name).join(', ') || 'None'}</p>
                <p><strong>Total Permissions:</strong> {auth.getUserPermissions().length}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <PermissionGuard permission="users:read">
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-800">Users Management</CardTitle>
                    <CardDescription className="text-green-600">
                      You have permission to read users
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      View Users
                    </Button>
                  </CardContent>
                </Card>
              </PermissionGuard>

              <PermissionGuard permission="roles:write" fallback={
                <Card className="border-red-200 bg-red-50">
                  <CardHeader>
                    <CardTitle className="text-red-800">Role Management</CardTitle>
                    <CardDescription className="text-red-600">
                      You don't have permission to manage roles
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" disabled className="bg-red-100 text-red-400">
                      No Access
                    </Button>
                  </CardContent>
                </Card>
              }>
                <Card className="border-green-200 bg-green-50">
                  <CardHeader>
                    <CardTitle className="text-green-800">Role Management</CardTitle>
                    <CardDescription className="text-green-600">
                      You have permission to manage roles
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Manage Roles
                    </Button>
                  </CardContent>
                </Card>
              </PermissionGuard>
            </div>

            <div className="p-4 border rounded-lg">
              <h4 className="font-semibold mb-2">Permission Tests</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                <div className={`p-2 rounded ${auth.hasPermission('tasks:read') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  tasks:read
                </div>
                <div className={`p-2 rounded ${auth.hasPermission('chats:write') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  chats:write
                </div>
                <div className={`p-2 rounded ${auth.hasPermission('settings:read') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  settings:read
                </div>
                <div className={`p-2 rounded ${auth.hasPermission('users:delete') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                  users:delete
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}