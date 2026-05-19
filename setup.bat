@echo off
echo.
echo ======================================
echo   CaterSearch — Quick Start Script
echo ======================================
echo.

node --version >nul 2>&1
if %errorlevel% neq 0 (
  echo [ERROR] Node.js is not installed.
  echo         Please install from: https://nodejs.org (v18 or higher)
  pause
  exit /b 1
)

echo [OK] Node.js detected
echo.

echo [1/4] Installing backend dependencies...
cd backend
if not exist .env (
  copy .env.example .env
  echo [OK] Created backend\.env
) else (
  echo [INFO] backend\.env already exists
)
call npm install --silent
echo [OK] Backend ready
echo.

echo [2/4] Installing frontend dependencies...
cd ..\frontend
if not exist .env.local (
  copy .env.example .env.local
  echo [OK] Created frontend\.env.local
) else (
  echo [INFO] frontend\.env.local already exists
)
call npm install --silent
echo [OK] Frontend ready
echo.

echo ======================================
echo  Setup complete!
echo.
echo  Start backend:   cd backend ^&^& npm run dev
echo  Start frontend:  cd frontend ^&^& npm run dev
echo.
echo  Then open: http://localhost:3000/caterers
echo ======================================
echo.
pause
