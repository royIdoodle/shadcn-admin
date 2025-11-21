import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { useAuthStore } from '@/stores/auth-store'
import { SYSTEM_ROLES } from '@/types/rbac'

export function RBACTestSummary() {
  const { auth } = useAuthStore()
  const user = auth.user

  if (!user) {
    return (
      <Card className="border-yellow-200 bg-yellow-50">
        <CardHeader>
          <CardTitle className="text-yellow-800">RBAC Test Summary</CardTitle>
          <CardDescription className="text-yellow-600">
            No user logged in - RBAC features are not active
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-yellow-700">
            Please log in to test RBAC functionality. Available test users:
          </p>
          <ul className="mt-2 space-y-1 text-sm text-yellow-700">
            <li>• admin@example.com (Super Admin - All permissions)</li>
            <li>• manager@example.com (Manager - Limited permissions)</li>
            <li>• user@example.com (User - Basic permissions only)</li>
          </ul>
        </CardContent>
      </Card>
    )
  }

  const availableRoles = SYSTEM_ROLES.map(role => ({
    name: role.name,
    permissions: role.permissions.length,
    hasRole: user.roles.some(r => r.id === role.id)
  }))

  return (
    <Card className="border-blue-200 bg-blue-50">
      <CardHeader>
        <CardTitle className="text-blue-800">RBAC System Status</CardTitle>
        <CardDescription className="text-blue-600">
          Current user: {user.email} ({user.roles.map(r => r.name).join(', ')})
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h4 className="font-semibold text-blue-800 mb-2">User Information</h4>
          <div className="text-sm space-y-1 text-blue-700">
            <p><strong>Account:</strong> {user.accountNo}</p>
            <p><strong>Total Permissions:</strong> {user.permissions.length}</p>
            <p><strong>Roles:</strong> {user.roles.map(r => r.name).join(', ')}</p>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-blue-800 mb-2">Available Roles</h4>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {availableRoles.map((role) => (
              <div 
                key={role.name} 
                className={`p-2 rounded border ${
                  role.hasRole 
                    ? 'bg-green-100 border-green-300 text-green-800' 
                    : 'bg-gray-100 border-gray-300 text-gray-600'
                }`}
              >
                <div className="font-medium">{role.name}</div>
                <div className="text-xs">{role.permissions} permissions</div>
                {role.hasRole && <div className="text-xs font-semibold">✓ Current Role</div>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-blue-800 mb-2">Key Permissions Test</h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className={`p-2 rounded ${auth.hasPermission('users:read') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              users:read
            </div>
            <div className={`p-2 rounded ${auth.hasPermission('users:write') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              users:write
            </div>
            <div className={`p-2 rounded ${auth.hasPermission('roles:write') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              roles:write
            </div>
            <div className={`p-2 rounded ${auth.hasPermission('tasks:read') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              tasks:read
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}