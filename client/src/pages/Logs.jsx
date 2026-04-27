import { useState, useRef, useEffect } from 'react'
import { FileText, RefreshCw, Trash2, Terminal } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

const presetLogs = [
  '[17:52:50] 管理面板已启动',
  '[17:52:50] 访问地址: http://192.168.116.1:8880',
  '[17:54:48] [第1次] 通过 SteamCMD 下载/更新 7 Days to Die 服务端 (AppID: 294420)...',
  '[17:54:48] [SteamCMD] Loading Steam API...OK',
  '[17:54:49] [SteamCMD] Logging in user [anonymous] to Steam Public...OK',
  '[17:54:50] [SteamCMD] Waiting for user info...OK',
  '[17:54:51] [SteamCMD] Downloading update...',
  '[17:55:00] [SteamCMD] Update state (0x3) reconfiguring, progress: 0.00 (0 / 0)',
  '[17:55:05] [SteamCMD] Update state (0x61) downloading, progress: 12.34 (12345678 / 100000000)',
  '[17:55:15] [SteamCMD] Update state (0x61) downloading, progress: 45.67 (45678901 / 100000000)',
  '[17:55:25] [SteamCMD] Update state (0x61) downloading, progress: 78.90 (78901234 / 100000000)',
  '[17:55:35] [SteamCMD] Update state (0x81) verifying update, progress: 95.00 (95000000 / 100000000)',
  '[17:56:01] [SteamCMD] Error! App 294420 state is 0x2 after update job.',
  '[17:56:01] SteamCMD 退出码: 8, 自我更新中, 5秒后自动重试 (1/3)...',
  '[17:56:06] [第2次] 通过 SteamCMD 下载/更新 7 Days to Die 服务端 (AppID: 294420)...',
  '[17:56:07] [SteamCMD] Loading Steam API...OK',
  '[17:56:08] [SteamCMD] Logging in user [anonymous] to Steam Public...OK',
  '[17:56:09] [SteamCMD] Success! App 294420 fully installed.',
  '[17:56:10] [Server] 服务端文件校验完成',
  '[17:56:11] [Server] 2024-01-15T17:56:11 INF [MODS] Start loading mods...',
  '[17:56:12] [Server] 2024-01-15T17:56:12 INF [MODS] Loading done, 3 mods loaded.',
  '[17:56:15] [Server] 2024-01-15T17:56:15 INF Starting dedicated server level MyGame',
  '[17:56:18] [Server] 2024-01-15T17:56:18 INF Dedicated server only build',
  '[17:56:20] [Server] 2024-01-15T17:56:20 INF Server started on port 26900',
  '[17:56:21] [Server] 2024-01-15T17:56:21 INF World seed: MyWorld',
  '[17:56:25] [Server] 2024-01-15T17:56:25 INF Game difficulty set to 2',
  '[17:56:30] [Server] 2024-01-15T17:56:30 INF Server is ready for players',
]

function getLogStyle(text) {
  if (text.includes('Error!') || text.includes('错误') || text.includes('失败')) {
    return 'text-red-400'
  }
  if (text.includes('OK') || text.includes('Success') || text.includes('完成') || text.includes('ready')) {
    return 'text-emerald-400'
  }
  if (text.includes('重试') || text.includes('retry') || text.includes('警告') || text.includes('Warning')) {
    return 'text-yellow-400'
  }
  return 'text-gray-300'
}

function parseLogLine(log) {
  // 解析时间戳 [HH:MM:SS]
  if (!log.startsWith('[')) return { time: '', source: '', content: log, style: getLogStyle(log) }

  const timeEnd = log.indexOf(']')
  if (timeEnd <= 0) return { time: '', source: '', content: log, style: getLogStyle(log) }

  const time = log.slice(1, timeEnd)
  let rest = log.slice(timeEnd + 1).trim()

  // 解析来源 [Source]
  let source = ''
  if (rest.startsWith('[')) {
    const srcEnd = rest.indexOf(']')
    if (srcEnd > 0) {
      source = rest.slice(1, srcEnd)
      rest = rest.slice(srcEnd + 1).trim()
    }
  }

  return { time, source, content: rest, style: getLogStyle(log) }
}

export default function Logs() {
  const [logs, setLogs] = useState(presetLogs)
  const scrollRef = useRef(null)

  // 自动滚动到底部
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [logs])

  const handleRefresh = () => {
    const now = new Date()
    const time = `[${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}]`
    const newLogs = [
      ...logs,
      `${time} [System] 日志已刷新`,
      `${time} [Server] 当前在线玩家: 0/8`,
      `${time} [Server] 服务器运行正常`,
    ]
    setLogs(newLogs)
    console.log('刷新日志')
    // TODO: 调用 API GET /api/logs
  }

  const handleClear = () => {
    if (!confirm('确定要清空所有日志吗？')) return
    setLogs([])
    console.log('清空日志')
    // TODO: 调用 API DELETE /api/logs
  }

  return (
    <div className="flex h-[calc(100vh-8rem)] flex-col space-y-4">
      {/* 页面标题 + 操作按钮 */}
      <div className="flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">运行日志</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            className="gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            刷新
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleClear}
            className="gap-1.5 text-red-600 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            清空
          </Button>
        </div>
      </div>

      {/* 日志终端容器 */}
      <div className="flex-1 min-h-0 rounded-xl border border-border bg-[#0d1117] shadow-sm overflow-hidden flex flex-col">
        {/* 终端标题栏 */}
        <div className="flex items-center gap-2 border-b border-gray-800 bg-[#161b22] px-4 py-2">
          <Terminal className="h-4 w-4 text-gray-500" />
          <span className="text-xs font-medium text-gray-400">server.log</span>
          <span className="ml-auto text-xs text-gray-600">{logs.length} 行</span>
        </div>

        {/* 日志内容区 */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 font-mono text-sm leading-relaxed"
        >
          {logs.length === 0 ? (
            <p className="text-center text-gray-600 py-12">暂无日志</p>
          ) : (
            <div className="space-y-0.5">
              {logs.map((log, index) => {
                const { time, source, content, style } = parseLogLine(log)
                return (
                  <div key={index} className="flex gap-2 hover:bg-white/5 rounded px-1 -mx-1">
                    <span className="shrink-0 text-gray-600 select-none">{time}</span>
                    {source && (
                      <span className="shrink-0 text-gray-500 select-none">[{source}]</span>
                    )}
                    <span className={cn('break-all', style)}>
                      {content}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
