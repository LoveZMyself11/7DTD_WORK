const express = require('express')
const path = require('path')
const cors = require('cors')
const os = require('os')
const { config } = require('./config')

const app = express()

app.use(cors())
app.use(express.json())

// API routes
app.get('/api/status', (req, res) => {
  res.json({
    status: 'stopped',
    address: '127.0.0.1:26900',
    uptime: 0,
    players: 0,
    maxPlayers: 0,
  })
})

app.get('/api/config', (req, res) => {
  res.json({
    host: config.host,
    port: config.port,
    serverPath: config.serverPath,
    steamcmd: config.steamcmd,
  })
})

app.get('/api/system/info', (req, res) => {
  const totalMem = os.totalmem()
  const freeMem = os.freemem()
  res.json({
    platform: os.platform(),
    arch: os.arch(),
    hostname: os.hostname(),
    cpuModel: os.cpus()[0]?.model || 'Unknown',
    cpuCores: os.cpus().length,
    totalMemory: (totalMem / 1024 / 1024 / 1024).toFixed(1),
    freeMemory: (freeMem / 1024 / 1024 / 1024).toFixed(1),
    uptime: formatUptime(os.uptime()),
    nodeVersion: process.version,
  })
})

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400)
  const hours = Math.floor((seconds % 86400) / 3600)
  const mins = Math.floor((seconds % 3600) / 60)
  const parts = []
  if (days > 0) parts.push(`${days}天`)
  if (hours > 0) parts.push(`${hours}小时`)
  parts.push(`${mins}分钟`)
  return parts.join(' ')
}

// Serve static files from client dist
app.use(express.static(path.join(__dirname, '../client/dist')))

// SPA fallback
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'))
})

app.listen(config.port, config.host, () => {
  console.log('========================================')
  console.log('  7DTD Server Manager 已启动')
  console.log('========================================')
  console.log(`
  管理地址: http://${config.host}:${config.port}`)

  // 打印所有可用的网络接口，方便用户找到外网IP
  const nets = os.networkInterfaces()
  const externalIps = []
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        externalIps.push({ name, address: net.address })
      }
    }
  }

  if (externalIps.length > 0) {
    console.log('')
    console.log('  外网访问地址:')
    for (const ip of externalIps) {
      console.log(`    http://${ip.address}:${config.port}  (${ip.name})`)
    }
  }

  console.log('')
  console.log(`  服务端路径: ${config.serverPath}`)
  console.log(`  Steam AppID: ${config.steamcmd.appId}`)
  console.log('========================================')
})
