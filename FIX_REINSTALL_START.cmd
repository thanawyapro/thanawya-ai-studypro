@echo off
setlocal EnableExtensions DisableDelayedExpansion
chcp 65001 >nul
cd /d "%~dp0"
title Thanaweya AI Study OS - Fix and Start

echo =========================================
echo Thanaweya AI Study OS - FIX AND START
echo =========================================
echo.

if not exist package.json (
  echo ERROR: package.json was not found in this folder.
  pause
  exit /b 1
)

npm config set registry https://registry.npmjs.org/ >nul 2>nul

echo Cleaning npm cache...
call npm cache verify

echo Removing node_modules and package-lock.json...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /f /q package-lock.json

echo Reinstalling dependencies...
call npm install --legacy-peer-deps
if errorlevel 1 (
  echo.
  echo ERROR: npm install failed again.
  echo Check your internet connection or try a different network.
  pause
  exit /b 1
)

call START_APP.cmd
