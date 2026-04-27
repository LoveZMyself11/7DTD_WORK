import { useState } from 'react'
import {
  Package,
  Wrench,
  Trash2,
  PackagePlus,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import UploadZone from '@/components/UploadZone'
import { useApp } from '@/hooks/use-app'

const MAX_SIZE = 2 * 1024 * 1024 * 1024 // 2GB

export default function Mods() {
  const { setModsCount } = useApp()
  const [mods, setMods] = useState([])

  const handleUpload = (files) => {
    const newMods = files.map((file, i) => ({
      id: Date.now() + i,
      name: file.name.replace(/\.[^/.]+$/, ''),
      version: '1.0.0',
      enabled: true,
      file,
    }))
    setMods((prev) => {
      const updated = [...prev, ...newMods]
      setModsCount(updated.length)
      return updated
    })
    console.log('上传模组:', files.map((f) => f.name))
    // TODO: 调用 API POST /api/mods/upload
  }

  const toggleMod = (id) => {
    setMods((prev) =>
      prev.map((mod) => (mod.id === id ? { ...mod, enabled: !mod.enabled } : mod))
    )
  }

  const deleteMod = (id) => {
    if (!confirm('确定要删除这个模组吗？')) return
    setMods((prev) => {
      const updated = prev.filter((mod) => mod.id !== id)
      setModsCount(updated.length)
      return updated
    })
  }

  const handleInstall = () => {
    console.log('安装模组到服务端:', mods)
    alert('模组安装功能待对接后端 API')
    // TODO: 调用 API POST /api/mods/install
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
            <Package className="h-5 w-5 text-primary" />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">模组管理</h2>
        </div>
        <button
          onClick={handleInstall}
          className="flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
        >
          <Wrench className="h-4 w-4" />
          安装到服务端
        </button>
      </div>

      {/* 上传模组区 */}
      <UploadZone
        accept=".zip,.rar,.7z"
        maxSize={MAX_SIZE}
        label="点击或拖拽文件到此处上传模组"
        sublabel="支持 .zip .rar .7z 格式，单文件最大 2GB"
        onUpload={handleUpload}
      />

      {/* 已安装模组区 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-semibold text-foreground">已安装模组</h3>
          <Badge variant="secondary" className="text-[10px]">
            {mods.length} 个
          </Badge>
        </div>

        {mods.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-gray-50/50 py-12">
            <PackagePlus className="mb-2 h-8 w-8 text-gray-300" />
            <p className="text-sm text-muted-foreground">暂无模组</p>
            <p className="mt-1 text-xs text-muted-foreground">上传模组后将在此显示</p>
          </div>
        ) : (
          <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
            {mods.map((mod) => (
              <div
                key={mod.id}
                className="flex items-center gap-4 bg-white px-4 py-3 transition-colors hover:bg-gray-50/50"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{mod.name}</p>
                  <p className="text-xs text-muted-foreground">版本 {mod.version}</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <span className={cn('text-xs', mod.enabled ? 'text-emerald-600' : 'text-gray-400')}>
                      {mod.enabled ? '已启用' : '已禁用'}
                    </span>
                    <Switch
                      checked={mod.enabled}
                      onCheckedChange={() => toggleMod(mod.id)}
                    />
                  </div>
                  <button
                    onClick={() => deleteMod(mod.id)}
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
