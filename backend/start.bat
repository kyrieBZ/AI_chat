@echo off
echo Starting AI Roleplay Backend...
echo.

:: 设置环境变量
set NODE_ENV=development
set PORT=5000

:: 检查Node.js
node --version
if errorlevel 1 (
    echo Node.js is not installed or not in PATH
    pause
    exit /b 1
)

:: 安装依赖
echo Installing dependencies...
call npm install

:: 启动服务器
echo Starting server...
call npm run dev

pause