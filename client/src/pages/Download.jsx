import { useState } from 'react'
import {
  Download,
  CheckCircle2,
  XCircle,
  Loader2,
  Info,
  HardDrive,
  FileCode,
  FolderOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export default function DownloadPage() {
  const [installPath, setInstallPath] = useState('D:\\7DaysToDieServer')
  const [steamcmdStatus, setSteamcmdStatus] = useState('ready')
  const [serverStatus, setServerStatus] = useState('not_installed')
  const [downloadStatus, setDownloadStatus] = useState('idle')
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = () => {
    if (isDownloading) {
      alert('已有下载任务正在进行中')
      return
    }
    console.log('开始下载服务端')
    setIsDownloading(true)
    setDownloadStatus('downloading')
    setServerStatus('not_installed')

    // 模拟下载完成
    setTimeout(() => {
      setIsDownloading(false)
      setDownloadStatus('completed')
      setServerStatus('installed')
      setSteamcmdStatus('ready')
      console.log('服务端下载完成')
    }, 5000)

    // TODO: 调用 API /api/server/download
  }

  const statusBadge = (status) => {
    switch (status) {
      case 'ready':
      case 'installed':
      case 'completed':
        return (
          <Badge className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
            <CheckCircle2 className="mr-1 h-3 w-3" />
            {status === 'ready' ? '已就绪' : status === 'installed' ? '已安装' : '已完成'}
          </Badge>
        )
      case 'missing':
      case 'not_installed':
        return (
          <Badge variant="secondary" className="bg-gray-100 text-gray-600 hover:bg-gray-100">
            <XCircle className="mr-1 h-3 w-3" />
            {status === 'missing' ? '未安装' : '未安装'}
          </Badge>
        )
      case 'downloading':
        return (
          <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100">
            <Loader2 className="mr-1 h-3 w-3 animate-spin" />
            下载中...
          </Badge>
        )
      default:
        return <Badge variant="secondary">未知</Badge>
    }
  }

  const infoItems = [
    { label: 'App ID', value: '294420', icon: FileCode, color: 'text-slate-500' },
    { label: '安装路径', value: installPath, icon: FolderOpen, color: 'text-slate-500', editable: true },
    { label: 'SteamCMD', value: steamcmdStatus, icon: HardDrive, color: 'text-slate-500', badge: true },
    { label: '服务端', value: serverStatus, icon: CheckCircle2, color: 'text-slate-500', badge: true },
    { label: '下载状态', value: downloadStatus, icon: Download, color: 'text-slate-500', badge: true },
  ]

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Download className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">通过 SteamCMD 下载服务端</h2>
        </div>
        <p className="pl-12 text-sm text-muted-foreground">
          自动下载 SteamCMD 并安装 7 Days to Die 专用服务端 (AppID: 294420)
        </p>
      </div>

      {/* 信息状态卡片 */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {infoItems.map((item) => {
          const Icon = item.icon
          return (
            <div
              key={item.label}
              className="rounded-xl border border-border bg-white p-4 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-2">
                <Icon className={cn('h-4 w-4', item.color)} />
                <span className="text-xs font-medium text-muted-foreground">{item.label}</span>
              </div>
              {item.editable ? (
                <Input
                  value={installPath}
                  onChange={(e) => setInstallPath(e.target.value)}
                  className="h-8 text-xs font-medium"
                />
              ) : item.badge ? (
                <div className="mt-1">{statusBadge(item.value)}</div>
              ) : (
                <p className="text-sm font-bold text-foreground">{item.value}</p>
              )}
            </div>
          )
        })}
      </div>

      {/* 下载按钮 */}
      <div className="rounded-xl border border-border bg-white p-6 shadow-sm">
        <Button
          onClick={handleDownload}
          disabled={isDownloading}
          className="h-11 gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-8 text-base text-white shadow-sm hover:from-blue-600 hover:to-blue-700 disabled:opacity-60"
        >
          {isDownloading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Download className="h-5 w-5" />
          )}
          {isDownloading ? '下载中...' : serverStatus === 'installed' ? '更新服务端' : '开始下载服务端'}
        </Button>

        {isDownloading && (
          <p className="mt-3 text-sm text-blue-600">
            正在下载中，请稍候... 可在「运行日志」页查看实时进度
          </p>
        )}
      </div>

      {/* 说明区域 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Info className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">下载说明</h3>
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            SteamCMD 不存在时会自动从 Valve 官方 CDN 下载
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            首次下载约需 10~20 GB 磁盘空间
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            下载进度可在左侧「运行日志」页实时查看
          </li>
          <li className="flex items-start gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            下载完成后会自动生成 serverconfig.xml
          </li>
        </ul>
      </div>
    </div>
  )
}
