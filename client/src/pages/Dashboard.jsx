import { useState, useEffect, useRef } from 'react'
import {
  Play,
  Square,
  RotateCcw,
  Users,
  Clock,
  Monitor,
  PlayCircle,
  Terminal,
  ChevronRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

// 模拟日志数据
const mockLogs = [
  '[17:56:01] [SteamCMD] Update state (0x3) reconfiguring, progress: 0.00 (0 / 0)',
  '[17:56:03] [SteamCMD] Update state (0x61) downloading, progress: 12.34 (12345678 / 100000000)',
  '[17:56:05] [SteamCMD] Update state (0x61) downloading, progress: 45.67 (45678901 / 100000000)',
  '[17:56:07] [SteamCMD] Update state (0x61) downloading, progress: 78.90 (78901234 / 100000000)',
  '[17:56:09] [SteamCMD] Update state (0x81) verifying update, progress: 95.00 (95000000 / 100000000)',
  '[17:56:11] [SteamCMD] Success! App \'294420\' fully installed.',
  '[17:56:15] [Server] 2024-01-15T17:56:15 INF [MODS] Start loading mods...',
  '[17:56:16] [Server] 2024-01-15T17:56:16 INF [MODS] Loading done, 3 mods loaded.',
  '[17:56:18] [Server] 2024-01-15T17:56:18 INF Starting dedicated server level MyGame',
  '[17:56:20] [Server] 2024-01-15T17:56:20 INF Dedicated server only build',
]

export default function Dashboard() {
  // 服务器状态
  const [serverStatus, setServerStatus] = useState('stopped')
  const [maxPlayers] = useState(8)
  const [uptime, setUptime] = useState('--')
  const [gamePort] = useState(26900)
  const [pid, setPid] = useState('--')
  const [logs] = useState(mockLogs)

  // 使用 ref 存储启动时间，避免在 effect 中同步 setState
  const startedAtRef = useRef(null)

  useEffect(() => {
    if (serverStatus !== 'running') {
      startedAtRef.current = null
      const timeout = setTimeout(() => setUptime('--'), 0)
      return () => clearTimeout(timeout)
    }
    if (!startedAtRef.current) {
      startedAtRef.current = Date.now()
    }
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startedAtRef.current) / 1000)
      const hours = Math.floor(elapsed / 3600)
      const minutes = Math.floor((elapsed % 3600) / 60)
      const seconds = elapsed % 60
      setUptime(
        `${hours.toString().padStart(2, '0')}:${minutes
          .toString()
          .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      )
    }, 1000)
    return () => clearInterval(interval)
  }, [serverStatus])

  const handleStart = () => {
    console.log('启动服务器')
    setServerStatus('running')
    setPid('11492')
    // TODO: 调用 API /api/server/start
  }

  const handleStop = () => {
    console.log('关闭服务器')
    setServerStatus('stopped')
    setPid('--')
    // TODO: 调用 API /api/server/stop
  }

  const handleRestart = () => {
    console.log('重启服务器')
    setServerStatus('restarting')
    setPid('--')
    setUptime('--')
    startedAtRef.current = null
    // 模拟重启完成后恢复运行
    setTimeout(() => {
      setServerStatus('running')
      setPid('11508')
    }, 3000)
    // TODO: 调用 API /api/server/restart
  }

  const statusConfig = {
    running: {
      label: '运行中',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      borderColor: 'border-emerald-200',
    },
    stopped: {
      label: '已停止',
      textColor: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
    },
    restarting: {
      label: '重启中',
      textColor: 'text-yellow-600',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200',
    },
  }

  const status = statusConfig[serverStatus]

  // 状态概览卡片数据
  const cards = [
    {
      title: '服务器状态',
      icon: PlayCircle,
      value: status.label,
      customValue: true,
      valueClass: status.textColor,
      iconClass: status.textColor,
      cardClass: status.bgColor,
      borderClass: status.borderColor,
    },
    {
      title: '最大玩家',
      icon: Users,
      value: maxPlayers,
      iconClass: 'text-blue-500',
      cardClass: 'bg-blue-50',
      borderClass: 'border-blue-200',
    },
    {
      title: '运行时间',
      icon: Clock,
      value: uptime,
      iconClass: 'text-purple-500',
      cardClass: 'bg-purple-50',
      borderClass: 'border-purple-200',
    },
    {
      title: '游戏端口',
      icon: Monitor,
      value: gamePort,
      iconClass: 'text-orange-500',
      cardClass: 'bg-orange-50',
      borderClass: 'border-orange-200',
    },
  ]

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <Terminal className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-foreground">仪表盘</h2>
      </div>

      {/* 状态概览卡片区 */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.title}
              className={cn(
                'rounded-xl border p-4 transition-all',
                card.borderClass,
                card.cardClass,
                'bg-white'
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg',
                    card.cardClass
                  )}
                >
                  <Icon className={cn('h-5 w-5', card.iconClass)} />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">{card.title}</p>
                  <p className={cn('text-lg font-bold', card.valueClass || 'text-foreground')}>
                    {card.value}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* 服务器控制区 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <h3 className="mb-4 text-base font-semibold text-foreground">服务器控制</h3>

        {/* 控制按钮 */}
        <div className="mb-5 flex flex-wrap gap-3">
          <Button
            onClick={handleStart}
            disabled={serverStatus === 'running' || serverStatus === 'restarting'}
            className="h-10 gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-sm hover:from-emerald-600 hover:to-emerald-700 disabled:opacity-50"
          >
            <Play className="h-4 w-4 fill-white" />
            启动服务器
          </Button>
          <Button
            onClick={handleStop}
            disabled={serverStatus === 'stopped' || serverStatus === 'restarting'}
            className="h-10 gap-2 rounded-lg bg-gradient-to-r from-red-500 to-red-600 text-white shadow-sm hover:from-red-600 hover:to-red-700 disabled:opacity-50"
          >
            <Square className="h-4 w-4 fill-white" />
            关闭服务器
          </Button>
          <Button
            onClick={handleRestart}
            disabled={serverStatus === 'stopped' || serverStatus === 'restarting'}
            className="h-10 gap-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500 text-white shadow-sm hover:from-yellow-500 hover:to-yellow-600 disabled:opacity-50"
          >
            <RotateCcw className="h-4 w-4" />
            重启服务器
          </Button>
        </div>

        {/* 服务器列表表格 */}
        <div className="overflow-hidden rounded-lg border border-border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-muted/60">
                <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">服务器名称</th>
                <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">服务端状态</th>
                <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">PID</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-border bg-white hover:bg-muted/30 transition-colors">
                <td className="px-4 py-3 font-medium text-foreground">我的七日杀服务器</td>
                <td className="px-4 py-3">
                  <span
                    className={cn(
                      'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                      serverStatus === 'running'
                        ? 'bg-emerald-100 text-emerald-700'
                        : serverStatus === 'restarting'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-gray-100 text-gray-600'
                    )}
                  >
                    {status.label}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-muted-foreground">{pid}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 最新日志区 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">最新日志</h3>
          <button
            onClick={() => console.log('查看全部日志')}
            className="flex items-center gap-1 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
          >
            查看全部
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="rounded-lg bg-gray-900 p-4 font-mono text-xs leading-relaxed">
          <div className="space-y-1 max-h-[280px] overflow-y-auto pr-2">
            {logs.map((log, index) => (
              <p key={index} className="text-gray-400 break-all">
                <span className="text-gray-500">{log.match(/^\[.*?\]/)?.[0] || ''}</span>
                <span className="text-gray-300">{log.replace(/^\[.*?\]/, '')}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
