const path = require('path')

const defaultConfig = {
  // 网络配置
  host: process.env.HOST || '0.0.0.0',
  port: parseInt(process.env.PORT, 10) || 8880,

  // 服务端路径
  serverPath: process.env.SERVER_PATH || 'D:\\7DaysToDieServer',

  // SteamCMD 配置
  steamcmd: {
    appId: 294420,
    autoUpdate: true,
  },

  // 面板安全
  auth: {
    enabled: false,
    username: process.env.ADMIN_USER || 'admin',
    password: process.env.ADMIN_PASS || 'admin',
  },
}

module.exports = { config: defaultConfig }
