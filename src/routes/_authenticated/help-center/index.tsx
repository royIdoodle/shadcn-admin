import { createFileRoute } from '@tanstack/react-router'
import { HelpCenterContent } from '@/features/components/help-center-content'

export const Route = createFileRoute('/_authenticated/help-center/')({
  component: HelpCenterContent,
})
