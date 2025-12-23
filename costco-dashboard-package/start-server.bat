@echo off
REM Windows batch script to start HTTP server for Costco Dashboard
setlocal

set PORT=8000
cd /d "%~dp0"

echo.
echo 🛒 Costco Expense Dashboard Server
echo ==================================
echo.

REM Try Python 3 first
where python3 >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Using Python 3 HTTP server
    python3 -m http.server %PORT%
    goto :end
)

REM Try Python 2
where python >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Using Python HTTP server
    python -m http.server %PORT%
    goto :end
)

REM Try PHP
where php >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Using PHP built-in server
    php -S localhost:%PORT%
    goto :end
)

REM Try Node.js
where node >nul 2>&1
if %errorlevel% == 0 (
    echo ✓ Using Node.js http-server
    call npx -y http-server -p %PORT%
    goto :end
)

echo ❌ No HTTP server found!
echo.
echo Please install one of the following:
echo   - Python 3 (recommended): https://www.python.org/downloads/
echo   - Node.js: https://nodejs.org/
echo   - PHP: https://www.php.net/downloads
echo.
echo Or simply double-click 'costco-dashboard.html' to open it directly!
pause
exit /b 1

:end

