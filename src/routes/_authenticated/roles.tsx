import { createFileRoute } from '@tanstack/react-router'
import { RolesPage } from '@/features/roles'
import { PermissionGuard } from '@/components/permission-guard'

export const Route = createFileRoute('/_authenticated/roles')({
  component: () => (
    <PermissionGuard permission="roles:read" fallback={<div className="p-8 text-center">You don't have permission to view roles.</div>}>
      <RolesPage />
    </PermissionGuard>
  ),
})