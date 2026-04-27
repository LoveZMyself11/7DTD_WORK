#!/usr/bin/env node
const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

function question(prompt) {
  return new Promise((resolve) => rl.question(prompt, resolve))
}

function run(cmd, cwd) {
  console.log(`> ${cmd}`)
  execSync(cmd, { cwd, stdio: 'inherit' })
}

async function main() {
  console.log('========================================')
  console.log('  7DTD Server Manager - 一键部署脚本')
  console.log('========================================')
  console.log('')

  const root = __dirname
  const serverDir = path.join(root, 'server')
  const clientDir = path.join(root, 'client')

  // 检查 Node.js
  console.log('[1/6] 检查 Node.js 环境...')
  try {
    const version = execSync('node -v', { encoding: 'utf8' }).trim()
    console.log(`[OK] Node.js ${version}`)
  } catch {
    console.error('[错误] 未检测到 Node.js，请先安装 Node.js 20+')
    process.exit(1)
  }

  // 配置询问
  console.log('')
  console.log('[2/6] 网络配置（直接回车使用默认值）')
  const host = await question('  绑定地址 (0.0.0.0=所有接口): ') || '0.0.0.0'
  const port = await question('  端口 (8880): ') || '8880'
  const serverPath = await question('  服务端路径 (D:\\7DaysToDieServer): ') || 'D:\\7DaysToDieServer'

  // 写入配置
  console.log('')
  console.log('[3/6] 写入配置文件...')
  const configPath = path.join(serverDir, 'config.js')
  const configContent = `const path = require('path')

const defaultConfig = {
  host: process.env.HOST || '${host}',
  port: parseInt(process.env.PORT, 10) || ${port},
  serverPath: process.env.SERVER_PATH || '${serverPath.replace(/\\/g, '\\\\')}',
  steamcmd: {
    appId: 294420,
    autoUpdate: true,
  },
  auth: {
    enabled: false,
    username: process.env.ADMIN_USER || 'admin',
    password: process.env.ADMIN_PASS || 'admin',
  },
}

module.exports = { config: defaultConfig }
`
  fs.writeFileSync(configPath, configContent, 'utf8')
  console.log(`[OK] 配置已保存: host=${host}, port=${port}`)

  // 安装后端依赖
  console.log('')
  console.log('[4/6] 安装后端依赖...')
  run('npm install', serverDir)

  // 安装前端依赖并构建
  console.log('')
  console.log('[5/6] 安装并构建前端...')
  run('npm install', clientDir)
  run('npm run build', clientDir)

  rl.close()

  // 启动服务
  console.log('')
  console.log('[6/6] 启动服务...')
  console.log('========================================')
  console.log('')

  const { spawn } = require('child_process')
  const proc = spawn('node', ['index.js'], {
    cwd: serverDir,
    stdio: 'inherit',
  })

  proc.on('exit', (code) => {
    console.log(`\n服务已退出 (code: ${code})`)
    process.exit(code)
  })

  process.on('SIGINT', () => {
    proc.kill('SIGINT')
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
