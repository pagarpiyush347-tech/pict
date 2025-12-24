@echo off
echo ========================================
echo   Dhan Rakshak - Starting Application
echo ========================================
echo.

echo [1/3] Checking MongoDB...
where mongod >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo WARNING: MongoDB not found in PATH
    echo Please make sure MongoDB is installed and running
    echo.
) else (
    echo MongoDB found!
)

echo [2/3] Installing backend dependencies...
cd server
if not exist node_modules (
    echo Installing packages...
    call npm install
) else (
    echo Dependencies already installed
)
cd ..

echo [3/3] Starting servers...
echo.
echo Frontend: http://localhost:4200
echo Backend API: http://localhost:5000
echo.
echo Press Ctrl+C to stop both servers
echo ========================================
echo.

call npm run start:all
