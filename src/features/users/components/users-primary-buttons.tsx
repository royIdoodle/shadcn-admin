import { MailPlus, UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useUsers } from './users-provider'
import { usePermission } from '@/hooks/use-permission'

export function UsersPrimaryButtons() {
  const { setOpen } = useUsers()
  const { canDo } = usePermission()
  
  // 如果用户没有邀请或添加用户的权限，不显示任何按钮
  if (!canDo('invite') && !canDo('add')) {
    return null
  }
  
  return (
    <div className='flex gap-2'>
      {canDo('invite') && (
        <Button
          variant='outline'
          className='space-x-1'
          onClick={() => setOpen('invite')}
        >
          <span>Invite User</span> <MailPlus size={18} />
        </Button>
      )}
      {canDo('add') && (
        <Button className='space-x-1' onClick={() => setOpen('add')}>
          <span>Add User</span> <UserPlus size={18} />
        </Button>
      )}
    </div>
  )
}
