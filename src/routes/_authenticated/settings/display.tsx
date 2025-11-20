import { createFileRoute } from '@tanstack/react-router'
import { SettingsDisplay } from '@/features/settings/display'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/settings/display')({
  component: () => (
    <ProtectedRoute requiredPath="/settings/display">
      <SettingsDisplay />
    </ProtectedRoute>
  ),
})
