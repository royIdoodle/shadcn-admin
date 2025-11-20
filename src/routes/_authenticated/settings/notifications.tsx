import { createFileRoute } from '@tanstack/react-router'
import { SettingsNotifications } from '@/features/settings/notifications'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/settings/notifications')({
  component: () => (
    <ProtectedRoute requiredPath="/settings/notifications">
      <SettingsNotifications />
    </ProtectedRoute>
  ),
})
