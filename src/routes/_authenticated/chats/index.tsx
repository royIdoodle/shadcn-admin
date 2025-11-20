import { createFileRoute } from '@tanstack/react-router'
import { Chats } from '@/features/chats'
import { ProtectedRoute } from '@/components/protected-route'

export const Route = createFileRoute('/_authenticated/chats/')({
  component: () => (
    <ProtectedRoute requiredPath="/chats">
      <Chats />
    </ProtectedRoute>
  ),
})
