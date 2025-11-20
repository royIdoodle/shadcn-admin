import z from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import { Apps } from '@/features/apps'
import { usePermission } from '@/hooks/use-permission'
import { UnauthorisedError as Unauthorized } from '@/features/errors/unauthorized-error'

const appsSearchSchema = z.object({
  type: z
    .enum(['all', 'connected', 'notConnected'])
    .optional()
    .catch(undefined),
  filter: z.string().optional().catch(''),
  sort: z.enum(['asc', 'desc']).optional().catch(undefined),
})

export const Route = createFileRoute('/_authenticated/apps/')({
  validateSearch: appsSearchSchema,
  component: () => {
    const { hasPermission } = usePermission()
    if (!hasPermission('/apps')) {
      return <Unauthorized />
    }
    return <Apps />
  },
})
