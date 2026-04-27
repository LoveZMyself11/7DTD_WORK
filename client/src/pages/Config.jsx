import { useState } from 'react'
import {
  Settings,
  Globe,
  Server,
  Save,
  Users,
  Gauge,
  Map,
  Expand,
  Sun,
  Lock,
  FolderOpen,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function Config() {
  // 网络端口
  const [webPort, setWebPort] = useState(8880)
  const [gamePort, setGamePort] = useState(26900)
  const [telnetPort, setTelnetPort] = useState(8081)
  const [telnetPassword, setTelnetPassword] = useState('admin')

  // 服务器设置
  const [serverName, setServerName] = useState('我的七日杀服务器')
  const [maxPlayers, setMaxPlayers] = useState(8)
  const [difficulty, setDifficulty] = useState(2)
  const [worldSeed, setWorldSeed] = useState('MyWorld')
  const [worldSize, setWorldSize] = useState(6144)
  const [dayLength, setDayLength] = useState(60)
  const [serverPassword, setServerPassword] = useState('')
  const [serverPath, setServerPath] = useState('D:\\7DaysToDieServer')

  const handleSave = () => {
    const config = {
      network: { webPort, gamePort, telnetPort, telnetPassword },
      server: { serverName, maxPlayers, difficulty, worldSeed, worldSize, dayLength, serverPassword, serverPath },
    }
    console.log('保存配置并生成 serverconfig.xml', config)
    alert('配置已保存（控制台查看详细数据）')
    // TODO: 调用 API POST /api/config/save
  }

  const formItem = (label, icon, children, className) => {
    const Icon = icon
    return (
      <div className={cn('space-y-2', className)}>
        <Label className="flex items-center gap-1.5 text-sm font-medium text-foreground">
          {Icon && <Icon className="h-3.5 w-3.5 text-muted-foreground" />}
          {label}
        </Label>
        {children}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <Settings className="h-5 w-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-foreground">端口与配置</h2>
      </div>

      {/* 区域1：网络端口 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-2">
          <Globe className="h-4 w-4 text-primary" />
          <h3 className="text-base font-semibold text-foreground">网络端口</h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {formItem('Web 管理端口', null,
            <Input
              type="number"
              value={webPort}
              onChange={(e) => setWebPort(Number(e.target.value))}
              placeholder="8880"
            />
          )}
          {formItem('游戏端口', null,
            <Input
              type="number"
              value={gamePort}
              onChange={(e) => setGamePort(Number(e.target.value))}
              placeholder="26900"
            />
          )}
          {formItem('Telnet 端口', null,
            <Input
              type="number"
              value={telnetPort}
              onChange={(e) => setTelnetPort(Number(e.target.value))}
              placeholder="8081"
            />
          )}
          {formItem('Telnet 密码', null,
            <Input
              type="text"
              value={telnetPassword}
              onChange={(e) => setTelnetPassword(e.target.value)}
              placeholder="admin"
            />
          )}
        </div>
      </div>

      {/* 区域2：服务器设置 */}
      <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center gap-2">
          <Server className="h-4 w-4 text-primary" />
          <h3 className="text-base font-semibold text-foreground">服务器设置</h3>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {formItem('服务器名称', Server,
            <Input
              type="text"
              value={serverName}
              onChange={(e) => setServerName(e.target.value)}
              placeholder="我的七日杀服务器"
            />
          )}
          {formItem('最大玩家数', Users,
            <Input
              type="number"
              value={maxPlayers}
              onChange={(e) => setMaxPlayers(Number(e.target.value))}
              placeholder="8"
              min={1}
              max={64}
            />
          )}
          {formItem('游戏难度 (0-5)', Gauge,
            <div className="flex items-center gap-3">
              <Input
                type="number"
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value))}
                placeholder="2"
                min={0}
                max={5}
                className="w-20"
              />
              <input
                type="range"
                min={0}
                max={5}
                value={difficulty}
                onChange={(e) => setDifficulty(Number(e.target.value))}
                className="flex-1 accent-primary"
              />
            </div>
          )}
          {formItem('世界种子', Map,
            <Input
              type="text"
              value={worldSeed}
              onChange={(e) => setWorldSeed(e.target.value)}
              placeholder="MyWorld"
            />
          )}
          {formItem('世界大小', Expand,
            <Input
              type="number"
              value={worldSize}
              onChange={(e) => setWorldSize(Number(e.target.value))}
              placeholder="6144"
            />
          )}
          {formItem('昼夜时长 (分钟)', Sun,
            <Input
              type="number"
              value={dayLength}
              onChange={(e) => setDayLength(Number(e.target.value))}
              placeholder="60"
            />
          )}
          {formItem('服务器密码', Lock,
            <Input
              type="text"
              value={serverPassword}
              onChange={(e) => setServerPassword(e.target.value)}
              placeholder="留空 = 无密码"
            />
          )}
          {formItem('服务端路径', FolderOpen,
            <Input
              type="text"
              value={serverPath}
              onChange={(e) => setServerPath(e.target.value)}
              placeholder="D:\\7DaysToDieServer"
            />
          )}
        </div>
      </div>

      {/* 底部保存按钮 */}
      <div className="flex justify-end rounded-xl border border-border bg-white p-5 shadow-sm">
        <Button
          onClick={handleSave}
          className="h-11 gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-8 text-base text-white shadow-sm hover:from-blue-600 hover:to-blue-700"
        >
          <Save className="h-5 w-5" />
          保存配置并生成 serverconfig.xml
        </Button>
      </div>
    </div>
  )
}
