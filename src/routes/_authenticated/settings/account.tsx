import { createFileRoute } from '@tanstack/react-router'
import { SettingsAccount } from '@/features/settings/account'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/settings/account')({
  component: () => (
    <ProtectedRoute requiredPath="/settings/account">
      <SettingsAccount />
    </ProtectedRoute>
  ),
})
