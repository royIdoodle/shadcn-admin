import { createFileRoute } from '@tanstack/react-router'
import { SettingsProfile } from '@/features/settings/profile'
import { usePermission } from '@/hooks/use-permission'
import { UnauthorisedError as Unauthorized } from '@/features/errors/unauthorized-error'

export const Route = createFileRoute('/_authenticated/settings/')({
  component: () => {
    const { hasPermission } = usePermission()
    if (!hasPermission('/settings')) {
      return <Unauthorized />
    }
    return <SettingsProfile />
  },
})
