import { useAuthStore } from '@/stores/auth-store'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Shield } from 'lucide-react'

export function DebugRoleSwitcher() {
  const { user, setUser } = useAuthStore((state) => state.auth)

  const switchRole = (role: 'admin' | 'expert' | 'auditor') => {
    if (user) {
      setUser({ ...user, role })
    } else {
      // 如果用户不存在，创建一个默认用户
      setUser({
        accountNo: 'debug-user',
        email: 'debug@example.com',
        role,
        exp: Date.now() + 3600000 // 1小时后过期
      })
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='outline' className='gap-2'>
          <Shield className='h-4 w-4' />
          {user?.role || '未登录'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={() => switchRole('admin')}>
          管理员
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => switchRole('expert')}>
          评估专家
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => switchRole('auditor')}>
          审核员
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}