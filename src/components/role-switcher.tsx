import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { toast } from 'sonner'
import { User, LogOut } from 'lucide-react'

export function RoleSwitcher() {
  const { currentUser, setCurrentUser } = useAuthStore()
  
  const handleRoleChange = (role: string) => {
    // 如果当前用户存在，基于现有用户修改角色；否则创建测试用户
    const updatedUser = currentUser 
      ? { ...currentUser, role: [role as 'admin' | 'expert' | 'reviewer'], updatedAt: new Date() }
      : {
          id: 'test-user-id',
          firstName: 'Test',
          lastName: 'User',
          username: 'testuser',
          email: 'test@example.com',
          phoneNumber: '+1234567890',
          role: [role as 'admin' | 'expert' | 'reviewer'],
          status: 'active' as const,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
    
    setCurrentUser(updatedUser);
    toast.success(`角色已切换为 ${role}`);
  }
  
  const handleLogout = () => {
    if (currentUser) {
      setCurrentUser(null)
      toast.success('已成功退出登录')
    }
  }
  
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button size='icon' variant='outline' className='md:size-7'>
          <User className='h-4 w-4' />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side='bottom' align='end'>
        <DropdownMenuItem disabled>
          当前角色: {currentUser?.role || '未登录'}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleRoleChange('admin')}>
          管理员 (admin)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleRoleChange('expert')}>
          评估专家 (expert)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleRoleChange('reviewer')}>
          审核员 (reviewer)
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleLogout} className='text-red-600'>
          <LogOut className='mr-2 h-4 w-4' />
          退出登录
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}