@echo off
echo Initializing Database...
echo.

:: 运行数据库初始化
node src/utils/databaseInit.js

if errorlevel 1 (
    echo Database initialization failed
    pause
    exit /b 1
)

echo Database initialized successfully
pause