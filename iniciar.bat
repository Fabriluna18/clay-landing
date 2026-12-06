@echo off
title Clay - Servidor de desarrollo
cd /d "%~dp0"

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] No se encontro Node.js / npm. Instalalo desde https://nodejs.org
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Instalando dependencias por primera vez...
  call npm install
  if errorlevel 1 (
    echo [ERROR] Fallo npm install.
    pause
    exit /b 1
  )
)

echo.
echo Iniciando Clay en http://localhost:5173
echo Para detener el servidor: Ctrl + C
echo.
call npm run dev -- --open

pause
