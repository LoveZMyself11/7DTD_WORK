import { useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  Map,
  Download,
  Settings,
  FileText,
  Monitor,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useApp } from '@/hooks/use-app'

const menuItems = [
  { path: '/', label: '仪表盘', icon: LayoutDashboard },
  { path: '/mods', label: '模组管理', icon: Package, badgeKey: 'modsCount' },
  { path: '/maps', label: '地图管理', icon: Map, badgeKey: 'mapsCount' },
  { path: '/download', label: '下载服务端', icon: Download },
  { path: '/config', label: '端口与配置', icon: Settings },
  { path: '/logs', label: '运行日志', icon: FileText },
  { path: '/system', label: '系统信息', icon: Monitor },
]

const externalLink = {
  href: 'https://www.xiongtianqi.cn',
  label: '熊天琪论坛',
  icon: ExternalLink,
}

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { modsCount, mapsCount } = useApp()

  const badgeValues = { modsCount, mapsCount }

  const handleNav = (path) => {
    navigate(path)
    onMobileClose?.()
  }

  const renderMenuItem = (item) => {
    const isActive = location.pathname === item.path
    const Icon = item.icon
    const badge = item.badgeKey ? badgeValues[item.badgeKey] : undefined

    const content = (
      <button
        onClick={() => handleNav(item.path)}
        className={cn(
          'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
          isActive
            ? 'bg-primary/10 text-primary'
            : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
          collapsed && 'justify-center px-2'
        )}
      >
        <Icon className={cn('h-5 w-5 shrink-0', isActive ? 'text-primary' : 'text-muted-foreground group-hover:text-accent-foreground')} />
        {!collapsed && (
          <>
            <span className="flex-1 text-left">{item.label}</span>
            {badge !== undefined && (
              <Badge variant="secondary" className="h-5 min-w-[20px] px-1.5 text-[10px]">
                {badge}
              </Badge>
            )}
          </>
        )}
      </button>
    )

    if (collapsed) {
      return (
        <Tooltip key={item.path} delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right" className="flex items-center gap-2">
            {item.label}
            {badge !== undefined && (
              <span className="ml-1 rounded-full bg-primary px-1.5 py-0.5 text-[10px] text-primary-foreground">
                {badge}
              </span>
            )}
          </TooltipContent>
        </Tooltip>
      )
    }

    return <div key={item.path}>{content}</div>
  }

  const renderExternalLink = () => {
    const Icon = externalLink.icon
    const content = (
      <a
        href={externalLink.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
          collapsed && 'justify-center px-2'
        )}
      >
        <Icon className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-accent-foreground" />
        {!collapsed && <span className="flex-1">{externalLink.label}</span>}
        {!collapsed && <ExternalLink className="h-3.5 w-3.5 opacity-50" />}
      </a>
    )

    if (collapsed) {
      return (
        <Tooltip key="external" delayDuration={0}>
          <TooltipTrigger asChild>{content}</TooltipTrigger>
          <TooltipContent side="right">{externalLink.label}</TooltipContent>
        </Tooltip>
      )
    }

    return <div key="external">{content}</div>
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      <aside
        className={cn(
          'fixed left-0 top-16 z-50 flex h-[calc(100vh-4rem)] flex-col border-r border-border bg-white transition-all duration-300 lg:static lg:top-0 lg:h-screen',
          collapsed ? 'w-[72px]' : 'w-64',
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        <div className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          <nav className="flex flex-1 flex-col gap-1">
            {menuItems.map(renderMenuItem)}

            {!collapsed && <Separator className="my-2" />}
            {collapsed && <div className="my-2 h-px w-full bg-border" />}

            {renderExternalLink()}
          </nav>
        </div>

        <div className="hidden lg:flex border-t border-border p-2 justify-center">
          <button
            onClick={onToggle}
            className="flex h-8 w-8 items-center justify-center rounded-md text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>
      </aside>
    </>
  )
}
