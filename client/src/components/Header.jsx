import { Menu, Server } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function Header({ onMenuToggle, serverStatus = 'stopped', serverAddress = '127.0.0.1:26900' }) {
  const statusConfig = {
    running: { color: 'bg-emerald-500', label: '运行中' },
    stopped: { color: 'bg-red-500', label: '已停止' },
    restarting: { color: 'bg-yellow-500', label: '重启中' },
  }

  const status = statusConfig[serverStatus] || statusConfig.stopped

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-border bg-white px-4 shadow-sm">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={onMenuToggle}
        >
          <Menu className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-white font-bold text-sm shadow">
            7D
          </div>
          <h1 className="text-base font-semibold tracking-tight text-foreground">
            7DTD 管理面板 <span className="text-muted-foreground font-normal">/ Server Manager</span>
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-full border border-border bg-muted/50 px-3 py-1.5">
          <span className={`relative flex h-2.5 w-2.5`}>
            <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${serverStatus === 'running' ? 'bg-emerald-400' : serverStatus === 'restarting' ? 'bg-yellow-400' : 'bg-red-400'}`}></span>
            <span className={`relative inline-flex h-2.5 w-2.5 rounded-full ${status.color}`}></span>
          </span>
          <span className="text-xs font-medium text-muted-foreground">{status.label}</span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 rounded-md bg-muted px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
          <Server className="h-3.5 w-3.5" />
          {serverAddress}
        </div>
      </div>
    </header>
  )
}
