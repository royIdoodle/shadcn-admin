import { createFileRoute } from '@tanstack/react-router'
import { SettingsProfile } from '@/features/settings/profile'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/settings/')({
  component: () => (
    <ProtectedRoute requiredPath="/settings">
      <SettingsProfile />
    </ProtectedRoute>
  ),
})
