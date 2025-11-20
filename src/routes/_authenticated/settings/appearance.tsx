import { createFileRoute } from '@tanstack/react-router'
import { SettingsAppearance } from '@/features/settings/appearance'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/settings/appearance')({
  component: () => (
    <ProtectedRoute requiredPath="/settings/appearance">
      <SettingsAppearance />
    </ProtectedRoute>
  ),
})
