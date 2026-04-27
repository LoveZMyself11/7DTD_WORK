import { useState, useEffect } from 'react'
import {
  Monitor,
  Cpu,
  HardDrive,
  MemoryStick,
  Clock,
  Server,
  Globe,
  Tag,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

const mockData = {
  platform: 'win32',
  arch: 'x64',
  hostname: 'DESKTOP-7DTD-SVR',
  cpuModel: 'Intel(R) Core(TM) i7-12700K @ 3.60GHz',
  cpuCores: 12,
  totalMemory: 32,
  freeMemory: 18.5,
  diskUsed: 245.3,
  diskTotal: 512.0,
  uptime: '3天 4小时 12分钟',
  nodeVersion: '20.19.5',
}

export default function SystemInfo() {
  const [data, setData] = useState(mockData)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // 模拟 API 加载
    const timer = setTimeout(() => {
      setLoading(false)
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  const refresh = async () => {
    setLoading(true)
    console.log('获取系统信息')
    // TODO: 调用 API GET /api/system/info
    setTimeout(() => {
      setData((prev) => ({
        ...prev,
        freeMemory: +(16 + Math.random() * 10).toFixed(1),
        uptime: '3天 4小时 ' + String(Math.floor(Math.random() * 60)).padStart(2, '0') + '分钟',
      }))
      setLoading(false)
    }, 600)
  }

  const infoItems = [
    {
      label: '操作系统',
      value: `${data.platform} (${data.arch})`,
      icon: Monitor,
      color: 'text-blue-500',
      bg: 'bg-blue-50',
    },
    {
      label: '主机名',
      value: data.hostname,
      icon: Globe,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50',
    },
    {
      label: 'CPU',
      value: data.cpuModel,
      icon: Cpu,
      color: 'text-orange-500',
      bg: 'bg-orange-50',
    },
    {
      label: 'CPU 核心',
      value: `${data.cpuCores} 核`,
      icon: Cpu,
      color: 'text-amber-500',
      bg: 'bg-amber-50',
    },
    {
      label: '总内存',
      value: `${data.totalMemory} GB`,
      icon: MemoryStick,
      color: 'text-purple-500',
      bg: 'bg-purple-50',
    },
    {
      label: '可用内存',
      value: `${data.freeMemory} GB`,
      icon: MemoryStick,
      color: 'text-emerald-500',
      bg: 'bg-emerald-50',
    },
    {
      label: '磁盘空间',
      value: `${data.diskUsed} GB / ${data.diskTotal} GB (${((data.diskUsed / data.diskTotal) * 100).toFixed(1)}%)`,
      icon: HardDrive,
      color: 'text-cyan-500',
      bg: 'bg-cyan-50',
      progress: true,
      progressPercent: (data.diskUsed / data.diskTotal) * 100,
    },
    {
      label: '系统运行',
      value: data.uptime,
      icon: Clock,
      color: 'text-pink-500',
      bg: 'bg-pink-50',
    },
    {
      label: 'Node.js',
      value: `v${data.nodeVersion}`,
      icon: Tag,
      color: 'text-lime-600',
      bg: 'bg-lime-50',
    },
  ]

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Monitor className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">系统信息</h2>
        </div>
        <button
          onClick={refresh}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-md border border-border bg-white px-3 py-1.5 text-sm font-medium text-muted-foreground shadow-sm hover:bg-gray-50 disabled:opacity-50 transition-colors"
        >
          <Server className={cn('h-3.5 w-3.5', loading && 'animate-spin')} />
          {loading ? '获取中...' : '刷新'}
        </button>
      </div>

      {/* 信息列表 */}
      <div className="rounded-xl border border-border bg-white shadow-sm overflow-hidden">
        {infoItems.map((item, index) => {
          const Icon = item.icon
          const isLast = index === infoItems.length - 1

          return (
            <div key={item.label}>
              <div className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-gray-50/50">
                <div
                  className={cn(
                    'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                    item.bg
                  )}
                >
                  <Icon className={cn('h-5 w-5', item.color)} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-muted-foreground">{item.label}</p>
                  <p className="mt-0.5 text-sm font-semibold text-foreground">{item.value}</p>
                  {item.progress && (
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${item.progressPercent}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
              {!isLast && <Separator />}
            </div>
          )
        })}
      </div>

      {/* 补充说明 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <h3 className="mb-3 text-sm font-semibold text-foreground">关于系统信息</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          系统信息数据由后端 Node.js 通过 <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-foreground">os</code> 和 <code className="rounded bg-gray-100 px-1.5 py-0.5 text-xs font-mono text-foreground">process</code> 模块动态获取。
          磁盘空间数据可能因操作系统权限限制而显示为估算值。点击右上角「刷新」按钮可重新获取最新数据。
        </p>
      </div>
    </div>
  )
}
