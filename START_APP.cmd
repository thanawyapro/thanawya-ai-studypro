@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
cd /d "%~dp0"
title Thanaweya AI Study OS - Start

echo =========================================
echo Thanaweya AI Study OS - START APP
echo =========================================
echo.
echo Project folder:
echo %CD%
echo.

if not exist package.json (
  echo ERROR: package.json was not found in this folder.
  echo Make sure you are running START_APP.cmd from the main project folder.
  echo.
  pause
  exit /b 1
)

where node >nul 2>nul
if errorlevel 1 (
  echo ERROR: Node.js is not installed or not in PATH.
  echo Install Node.js LTS then restart your computer and run this file again.
  echo.
  pause
  exit /b 1
)

where npm >nul 2>nul
if errorlevel 1 (
  echo ERROR: npm was not found.
  echo Reinstall Node.js LTS then run this file again.
  echo.
  pause
  exit /b 1
)

echo Node version:
node -v
echo npm version:
npm -v
echo.

npm config set registry https://registry.npmjs.org/ >nul 2>nul

if not exist .env.local (
  echo ERROR: .env.local is missing.
  echo Creating a blank .env.local now. Edit it and run again.
  > .env.local echo VITE_SUPABASE_URL=""
  >> .env.local echo VITE_SUPABASE_ANON_KEY=""
  >> .env.local echo GEMINI_API_KEY=""
  >> .env.local echo OPENAI_API_KEY=""
  >> .env.local echo OPENAI_MODEL="gpt-5.4-mini"
  >> .env.local echo APP_URL="http://localhost:3000"
  notepad .env.local
  pause
  exit /b 1
)

copy .env.local .env >nul 2>nul

if not exist node_modules (
  echo node_modules not found. Installing dependencies from public npm registry...
  echo This can take 5-20 minutes on first run.
  echo.
  call npm install --legacy-peer-deps
  if errorlevel 1 (
    echo.
    echo ERROR: npm install failed.
    echo Try running FIX_REINSTALL_START.cmd
    echo.
    pause
    exit /b 1
  )
) else (
  echo node_modules found. Skipping npm install.
)

echo.
echo Starting app server...
echo When you see: Server successfully booted
echo open: http://localhost:3000
echo.
echo Browser will open in 8 seconds.
start "" cmd /c "timeout /t 8 /nobreak >nul && start http://localhost:3000"
echo.
call npm run dev

echo.
echo The server stopped.
pause
