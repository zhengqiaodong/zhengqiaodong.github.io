@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"

rem 使用 E 盘 Node.js 运行本地预览
set "NODE=E:\AI  2025-10-30\基础编程软件\NODE.js编程的运行环境"
set "PATH=%NODE%;%PATH%"

echo ============================================
echo   正在启动博客本地预览...
echo   启动后浏览器访问: http://localhost:5173
echo   按 Ctrl+C 关闭预览
echo ============================================
call npm run dev

pause
