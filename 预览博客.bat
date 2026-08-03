@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "NODE_HOME=E:\AI 2025-10-30\ji-chu-bian-cheng-ruan-jian\NODE.jsbian-cheng-de-yun-xing-huan-jing"
set "PATH=%NODE_HOME%;%PATH%"
npm run dev
pause