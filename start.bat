@echo off
chcp 65001 >nul
title 7DTD Server Manager - 一键部署
cd /d "%~dp0"

echo ========================================
echo   7DTD Server Manager - 一键部署脚本
echo ========================================
echo.

:: 检查 Node.js
echo [1/5] 检查 Node.js 环境...
node -v >nul 2>&1
if errorlevel 1 (
    echo [错误] 未检测到 Node.js，请先安装 Node.js 20+ ^(https://nodejs.org/^)
    pause
    exit /b 1
)
echo [OK] Node.js 已安装

:: 安装后端依赖
echo.
echo [2/5] 安装后端依赖...
cd server
call npm install
if errorlevel 1 (
    echo [错误] 后端依赖安装失败
    pause
    exit /b 1
)
echo [OK] 后端依赖安装完成

:: 安装前端依赖并构建
echo.
echo [3/5] 安装前端依赖...
cd ..\client
call npm install
if errorlevel 1 (
    echo [错误] 前端依赖安装失败
    pause
    exit /b 1
)
echo [OK] 前端依赖安装完成

echo.
echo [4/5] 构建前端...
call npm run build
if errorlevel 1 (
    echo [错误] 前端构建失败
    pause
    exit /b 1
)
echo [OK] 前端构建完成

:: 启动服务
echo.
echo [5/5] 启动 7DTD Server Manager...
cd ..\server

echo.
echo ========================================
echo   服务启动中，请勿关闭此窗口...
echo ========================================
echo.

node index.js

pause
