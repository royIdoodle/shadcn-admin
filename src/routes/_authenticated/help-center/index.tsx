import { createFileRoute } from '@tanstack/react-router'
import { ComingSoon } from '@/components/coming-soon'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/help-center/')({
  component: () => (
    <ProtectedRoute requiredPath="/help-center">
      <ComingSoon />
    </ProtectedRoute>
  ),
})
