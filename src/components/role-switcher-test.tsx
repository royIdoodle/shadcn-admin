import { useAuthStore } from '@/stores/auth-store'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export function RoleSwitcherTest() {
  const { auth } = useAuthStore()
  const user = auth.user

  if (!user) {
    return (
      <Card className="border-orange-200 bg-orange-50">
        <CardHeader>
          <CardTitle className="text-orange-800">Role Switcher Test</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-orange-700">Please log in to test role switching</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-green-200 bg-green-50">
      <CardHeader>
        <CardTitle className="text-green-800">✅ Role Switcher Active</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-green-700">
          <strong>Current User:</strong> {user.email}
        </p>
        <p className="text-sm text-green-700">
          <strong>Current Role:</strong> {user.roles.map(r => r.name).join(', ')}
        </p>
        <p className="text-sm text-green-700">
          <strong>Permissions:</strong> {user.permissions.length} total
        </p>
        <div className="mt-3 p-2 bg-white rounded border text-xs text-green-600">
          💡 Use the blue "DEBUG" button in the top navigation to quickly switch between roles!
        </div>
      </CardContent>
    </Card>
  )
}