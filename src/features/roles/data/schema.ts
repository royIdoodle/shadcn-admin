import { z } from 'zod'

export const roleFormSchema = z.object({
  name: z
    .string()
    .min(1, 'Please enter role name')
    .min(2, 'Role name must be at least 2 characters')
    .max(50, 'Role name must not be longer than 50 characters'),
  description: z
    .string()
    .max(200, 'Description must not be longer than 200 characters')
    .optional(),
  permissions: z
    .array(z.string())
    .min(1, 'Please select at least one permission'),
})

export type RoleFormValues = z.infer<typeof roleFormSchema>