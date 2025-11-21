import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function AuthDebug() {
  const { auth } = useAuthStore()
  
  const handleTestLogin = () => {
    // Test with admin user
    const testUser = {
      id: 'test',
      accountNo: 'TEST001',
      email: 'test@example.com',
      roles: [{
        id: '1',
        name: 'Super Admin',
        description: 'Full system access',
        permissions: [{
          id: '1',
          name: 'dashboard:read',
          resource: 'dashboard',
          action: 'read',
          description: 'View dashboard'
        }]
      }],
      permissions: [{
        id: '1',
        name: 'dashboard:read',
        resource: 'dashboard',
        action: 'read',
        description: 'View dashboard'
      }],
      exp: Date.now() + 3600000
    }
    
    auth.setUser(testUser)
    auth.setAccessToken('test-token')
  }
  
  const handleLogout = () => {
    auth.reset()
  }

  return (
    <Card className="border-red-200 bg-red-50">
      <CardHeader>
        <CardTitle className="text-red-800">Auth Debug Panel</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm space-y-2">
          <p><strong>User Status:</strong> {auth.user ? 'Logged In' : 'Not Logged In'}</p>
          {auth.user && (
            <>
              <p><strong>Email:</strong> {auth.user.email}</p>
              <p><strong>Account:</strong> {auth.user.accountNo}</p>
              <p><strong>Roles:</strong> {auth.user.roles.map(r => r.name).join(', ')}</p>
              <p><strong>Permissions:</strong> {auth.user.permissions.length}</p>
              <p><strong>Token:</strong> {auth.accessToken ? 'Present' : 'Missing'}</p>
            </>
          )}
        </div>
        
        <div className="flex gap-2">
          <Button onClick={handleTestLogin} size="sm" variant="outline">
            Test Login
          </Button>
          <Button onClick={handleLogout} size="sm" variant="outline">
            Logout
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}