import { useLayout } from '@/context/layout-provider'
import { usePermission } from '@/hooks/use-permission'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
} from '@/components/ui/sidebar'
// import { AppTitle } from './app-title'
import { sidebarData } from './data/sidebar-data'
import { NavGroup } from './nav-group'
import { NavUser } from './nav-user'
import { TeamSwitcher } from './team-switcher'

export function AppSidebar() {
  const { collapsible, variant } = useLayout()
  const { hasPermission } = usePermission()

  // 过滤导航组和导航项
  const filteredNavGroups = sidebarData.navGroups.map(group => {
    const filteredItems = group.items.filter(item => {
      // 如果有子项，过滤子项
      if (item.items) {
        const filteredChildren = item.items.filter(child => 
          child.url && hasPermission(child.url)
        )
        return filteredChildren.length > 0
      }
      // 否则直接检查权限
      return item.url && hasPermission(item.url)
    })
    return { ...group, items: filteredItems }
  }).filter(group => group.items.length > 0)

  return (
    <Sidebar collapsible={collapsible} variant={variant}>
      <SidebarHeader>
        <TeamSwitcher teams={sidebarData.teams} />

        {/* Replace <TeamSwitch /> with the following <AppTitle />
         /* if you want to use the normal app title instead of TeamSwitch dropdown */}
        {/* <AppTitle /> */}
      </SidebarHeader>
      <SidebarContent>
        {filteredNavGroups.map((props) => (
          <NavGroup key={props.title} {...props} />
        ))}
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={sidebarData.user} />
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  )
}
