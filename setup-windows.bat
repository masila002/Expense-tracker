@echo off
REM Expense Tracking Dashboard - Quick Start Script (Windows)

echo.
echo ========================================
echo Expense Tracking Dashboard
echo Quick Start Script
echo ========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Detected Node.js version:
node --version
echo.

REM Install dependencies
echo.
echo [1/4] Installing backend dependencies...
cd server
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [2/4] Installing frontend dependencies...
cd client
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo [3/4] Setting up environment files...
if not exist "server\.env" (
    copy server\.env.example server\.env
    echo Created server\.env file. Please update with your settings.
)

echo.
echo [4/4] Setup complete!
echo.
echo ========================================
echo Next Steps:
echo ========================================
echo.
echo 1. Ensure MongoDB is running:
echo    - Locally: mongod
echo    - Or use MongoDB Atlas connection string
echo.
echo 2. Update server\.env with your settings:
echo    - MONGODB_URI
echo    - JWT_SECRET
echo.
echo 3. To start development:
echo    - Terminal 1: cd server ^&^& npm run dev
echo    - Terminal 2: cd client ^&^& npm start
echo.
echo 4. Access the app at http://localhost:3000
echo.
pause
