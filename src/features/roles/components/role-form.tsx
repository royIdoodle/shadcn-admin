import { useEffect, useState } from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Checkbox } from '@/components/ui/checkbox'
import { SYSTEM_PERMISSIONS, type Permission, type Role } from '@/types/rbac'
import { roleFormSchema, type RoleFormValues } from '../data/schema'
import { createRole, updateRole } from '../data/roles'
import { getPermissionsByResource } from '@/types/rbac'

interface RoleFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  role?: Role | null
  onSuccess: () => void
}

export function RoleForm({ open, onOpenChange, role, onSuccess }: RoleFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleFormSchema),
    defaultValues: {
      name: role?.name || '',
      description: role?.description || '',
      permissions: role?.permissions.map(p => p.id) || [],
    },
  })

  useEffect(() => {
    if (role) {
      form.reset({
        name: role.name,
        description: role.description || '',
        permissions: role.permissions.map(p => p.id),
      })
    } else {
      form.reset({
        name: '',
        description: '',
        permissions: [],
      })
    }
  }, [role, form])

  const onSubmit = async (data: RoleFormValues) => {
    setIsSubmitting(true)
    try {
      const selectedPermissions = SYSTEM_PERMISSIONS.filter(p => 
        data.permissions.includes(p.id)
      )

      const roleData = {
        name: data.name,
        description: data.description,
        permissions: selectedPermissions,
      }

      if (role) {
        await updateRole(role.id, roleData)
      } else {
        await createRole(roleData)
      }

      onSuccess()
      onOpenChange(false)
    } catch (error) {
      console.error('Failed to save role:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handlePermissionToggle = (permissionId: string) => {
    const currentPermissions = form.getValues('permissions')
    const newPermissions = currentPermissions.includes(permissionId)
      ? currentPermissions.filter(id => id !== permissionId)
      : [...currentPermissions, permissionId]
    
    form.setValue('permissions', newPermissions, { shouldValidate: true })
  }

  const handleResourceToggle = (resource: string) => {
    const resourcePermissions = getPermissionsByResource(SYSTEM_PERMISSIONS, resource)
    const currentPermissions = form.getValues('permissions')
    const resourcePermissionIds = resourcePermissions.map(p => p.id)
    
    const hasAllResourcePermissions = resourcePermissionIds.every(id => 
      currentPermissions.includes(id)
    )

    if (hasAllResourcePermissions) {
      // Remove all permissions for this resource
      form.setValue(
        'permissions',
        currentPermissions.filter(id => !resourcePermissionIds.includes(id)),
        { shouldValidate: true }
      )
    } else {
      // Add all permissions for this resource
      form.setValue(
        'permissions',
        [...new Set([...currentPermissions, ...resourcePermissionIds])],
        { shouldValidate: true }
      )
    }
  }

  const resources = Array.from(new Set(SYSTEM_PERMISSIONS.map(p => p.resource)))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh]">
        <DialogHeader>
          <DialogTitle>{role ? 'Edit Role' : 'Create Role'}</DialogTitle>
          <DialogDescription>
            {role ? 'Update role information and permissions' : 'Create a new role with specific permissions'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Role Name</Label>
              <Input
                id="name"
                {...form.register('name')}
                placeholder="Enter role name"
              />
              {form.formState.errors.name && (
                <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...form.register('description')}
                placeholder="Enter role description (optional)"
                rows={3}
              />
              {form.formState.errors.description && (
                <p className="text-sm text-destructive">{form.formState.errors.description.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label>Permissions</Label>
              <p className="text-sm text-muted-foreground">
                Select permissions for this role. You can toggle individual permissions or entire resources.
              </p>
            </div>

            <ScrollArea className="h-[300px] border rounded-lg p-4">
              <div className="space-y-6">
                {resources.map((resource) => {
                  const resourcePermissions = getPermissionsByResource(SYSTEM_PERMISSIONS, resource)
                  const currentPermissions = form.getValues('permissions')
                  const hasResourcePermissions = resourcePermissions.some(p => 
                    currentPermissions.includes(p.id)
                  )

                  return (
                    <div key={resource} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium capitalize">{resource}</h4>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => handleResourceToggle(resource)}
                        >
                          {hasResourcePermissions ? 'Deselect All' : 'Select All'}
                        </Button>
                      </div>

                      <div className="grid gap-2 pl-4">
                        {resourcePermissions.map((permission) => (
                          <div key={permission.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={permission.id}
                              checked={currentPermissions.includes(permission.id)}
                              onCheckedChange={() => handlePermissionToggle(permission.id)}
                            />
                            <Label
                              htmlFor={permission.id}
                              className="text-sm font-normal cursor-pointer flex-1"
                            >
                              <div className="flex items-center gap-2">
                                <span className="capitalize">{permission.action}</span>
                                {permission.description && (
                                  <Badge variant="secondary" size="sm">
                                    {permission.description}
                                  </Badge>
                                )}
                              </div>
                            </Label>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            {form.formState.errors.permissions && (
              <p className="text-sm text-destructive">{form.formState.errors.permissions.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : role ? 'Update Role' : 'Create Role'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}