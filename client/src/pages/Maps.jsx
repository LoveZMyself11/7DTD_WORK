import { useState } from 'react'
import {
  Map,
  Wrench,
  Trash2,
  MapPlus,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import UploadZone from '@/components/UploadZone'
import { useApp } from '@/hooks/use-app'

const MAX_SIZE = 2 * 1024 * 1024 * 1024 // 2GB

function formatBytes(bytes) {
  if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB'
  if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB'
  if (bytes >= 1024) return (bytes / 1024).toFixed(2) + ' KB'
  return bytes + ' B'
}

export default function Maps() {
  const { setMapsCount } = useApp()
  const [maps, setMaps] = useState([])

  const handleUpload = (files) => {
    const newMaps = files.map((file, i) => ({
      id: Date.now() + i,
      name: file.name,
      size: file.size,
      uploadTime: new Date().toLocaleString('zh-CN'),
      file,
    }))
    setMaps((prev) => {
      const updated = [...prev, ...newMaps]
      setMapsCount(updated.length)
      return updated
    })
    console.log('上传地图:', files.map((f) => f.name))
    // TODO: 调用 API POST /api/maps/upload
  }

  const deleteMap = (id) => {
    if (!confirm('确定要删除这个地图文件吗？')) return
    setMaps((prev) => {
      const updated = prev.filter((map) => map.id !== id)
      setMapsCount(updated.length)
      return updated
    })
  }

  const handleInstall = () => {
    console.log('安装地图到服务端:', maps)
    alert('地图安装功能待对接后端 API')
    // TODO: 调用 API POST /api/maps/install
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Map className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">地图管理</h2>
        </div>
        <button
          onClick={handleInstall}
          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          <Wrench className="h-4 w-4" />
          安装到服务端
        </button>
      </div>

      {/* 上传地图区 */}
      <UploadZone
        accept=".zip,.rar,.7z,.ttw,.bak"
        maxSize={MAX_SIZE}
        label="点击或拖拽文件到此处上传地图"
        sublabel="支持 .zip .rar .7z .ttw .bak 格式，单文件最大 2GB"
        onUpload={handleUpload}
      />

      {/* 已上传地图区 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">已上传地图</h3>
          <Badge variant="secondary" className="text-[10px]">
            {maps.length} 个
          </Badge>
        </div>

        {maps.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-gray-50/50 py-12">
            <MapPlus className="mb-2 h-8 w-8 text-gray-300" />
            <p className="text-sm text-muted-foreground">暂无地图文件</p>
            <p className="mt-1 text-xs text-muted-foreground">上传地图后将在此显示</p>
          </div>
        ) : (
          <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
            {maps.map((map) => (
              <div
                key={map.id}
                className="flex items-center gap-4 bg-white px-4 py-3 transition-colors hover:bg-gray-50/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                  <Map className="h-4 w-4 text-orange-500" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{map.name}</p>
                  <p className="text-xs text-muted-foreground">{map.uploadTime}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-muted px-2 py-1 text-xs font-medium text-muted-foreground">
                    {formatBytes(map.size)}
                  </span>
                  <button
                    onClick={() => deleteMap(map.id)}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    title="删除"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
