# 7DTD 管理面板 / 七日杀服务端管理器

> **Version: v1.0** — 基于 React + Vite + TailwindCSS + Node.js 的 7 Days to Die 专用服务端 Web 管理面板。

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + Vite 6 + TailwindCSS 4 + shadcn/ui |
| 后端 | Node.js 20 + Express 4 |
| 图标 | Lucide React |

---

## 项目结构

```
7D7D_Work/
├── client/                    # React 前端
│   ├── src/
│   │   ├── components/        # 布局组件 + UI 组件
│   │   ├── pages/             # 7 个功能页面
│   │   ├── context/           # 全局状态 (AppContext)
│   │   ├── hooks/             # 自定义 Hooks
│   │   └── lib/               # 工具函数
│   └── dist/                  # 构建输出 (由后端托管)
│
├── server/                    # Node.js 后端
│   ├── index.js               # Express 入口
│   ├── config.js              # 服务器配置文件
│   └── package.json
│
├── start.bat                  # Windows 一键部署脚本
├── deploy.js                  # Node.js 交互式部署脚本
└── README.md
```

---

## 功能模块

| 页面 | 功能 |
|------|------|
| 仪表盘 | 服务器状态卡片、启停控制、运行日志预览 |
| 模组管理 | 拖拽上传、启用/禁用开关、删除、安装到服务端 |
| 地图管理 | 拖拽上传、文件列表、删除、安装到服务端 |
| 下载服务端 | SteamCMD 自动下载/更新 7DTD 服务端 |
| 端口与配置 | Web/游戏/Telnet 端口、服务器参数、生成 serverconfig.xml |
| 运行日志 | 终端风格日志、颜色区分、自动滚动、刷新/清空 |
| 系统信息 | OS/CPU/内存/磁盘/Node.js 动态数据展示 |

---

## 一键部署（推荐）

### Windows 服务器

双击运行根目录下的 `start.bat`：

```
start.bat
```

脚本会自动完成：检查环境 → 安装依赖 → 构建前端 → 启动服务。

### 交互式配置部署（支持自定义 IP/端口）

```bash
node deploy.js
```

按提示输入：
- **绑定地址**：`0.0.0.0`（允许外网访问，默认）或指定具体内网/公网 IP
- **端口**：`8880`（默认）
- **服务端路径**：`D:\7DaysToDieServer`（默认）

部署完成后，控制台会打印所有可用的访问地址：

```
========================================
  7DTD Server Manager 已启动
========================================

  管理地址: http://0.0.0.0:8880

  外网访问地址:
    http://192.168.1.100:8880  (以太网)
    http://10.0.0.5:8880       (WLAN)

  服务端路径: D:\7DaysToDieServer
  Steam AppID: 294420
========================================
```

---

## 手动部署

### 环境要求

- Node.js >= 20.x
- npm >= 10.x

### 安装依赖

```bash
# 前端
cd client
npm install

# 后端
cd ../server
npm install
```

### 配置外网访问

编辑 `server/config.js`：

```js
const defaultConfig = {
  host: '0.0.0.0',        // 0.0.0.0 = 允许所有 IP 访问（外网/内网）
  port: 8880,             // 管理面板端口
  serverPath: 'D:\\7DaysToDieServer',
  // ...
}
```

- `host: '0.0.0.0'` — 允许外网访问（推荐服务器部署使用）
- `host: '127.0.0.1'` — 仅本机访问（本地调试使用）
- `host: '192.168.x.x'` — 仅绑定到指定网卡

### 开发模式

```bash
# 1. 启动前端开发服务器
cd client
npm run dev
# 访问 http://localhost:5173

# 2. 另起终端启动后端
cd server
node index.js
# 访问 http://localhost:8880
```

### 生产模式

```bash
# 1. 构建前端
cd client
npm run build

# 2. 启动后端（自动托管 dist 静态文件）
cd ../server
node index.js
# 访问 http://localhost:8880
```

---

## 环境变量配置

| 变量名 | 说明 | 默认值 |
|--------|------|--------|
| `HOST` | 绑定地址 | `0.0.0.0` |
| `PORT` | 服务端口 | `8880` |
| `SERVER_PATH` | 7DTD 服务端安装路径 | `D:\7DaysToDieServer` |
| `ADMIN_USER` | 管理员账号 | `admin` |
| `ADMIN_PASS` | 管理员密码 | `admin` |

示例：
```bash
set PORT=8080
set HOST=192.168.1.100
node server/index.js
```

---

## 默认配置

| 配置项 | 默认值 |
|--------|--------|
| Web 管理端口 | `8880` |
| 游戏端口 | `26900` |
| Telnet 端口 | `8081` |
| 服务端安装路径 | `D:\7DaysToDieServer` |
| Steam App ID | `294420` |

---

## 代码规范

- 前端使用 ESLint (React Hooks + Refresh 规则)
- 组件采用函数式组件 + forwardRef 模式
- 样式使用 TailwindCSS 工具类
- 状态管理使用 React Context (modsCount / mapsCount)
- 预留 API 接口以 `// TODO: 调用 API` 标注

---

## 关联社区

- [熊天琪论坛](https://www.xiongtianqi.cn) — 资源分享 / 教程社区
