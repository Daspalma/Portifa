@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instale o Node.js para abrir esta versao local.
  pause
  exit /b 1
)
node preview.cjs
pause
