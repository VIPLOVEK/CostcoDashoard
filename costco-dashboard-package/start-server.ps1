# PowerShell script to start HTTP server for Costco Dashboard
# Works on Windows with PowerShell

$PORT = 8000
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
Set-Location $ScriptDir

Write-Host ""
Write-Host "🛒 Costco Expense Dashboard Server" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Try Python 3
if (Get-Command python3 -ErrorAction SilentlyContinue) {
    Write-Host "✓ Using Python 3 HTTP server" -ForegroundColor Green
    python3 -m http.server $PORT
    exit
}

# Try Python
if (Get-Command python -ErrorAction SilentlyContinue) {
    Write-Host "✓ Using Python HTTP server" -ForegroundColor Green
    python -m http.server $PORT
    exit
}

# Try PHP
if (Get-Command php -ErrorAction SilentlyContinue) {
    Write-Host "✓ Using PHP built-in server" -ForegroundColor Green
    php -S localhost:$PORT
    exit
}

# Try Node.js
if (Get-Command node -ErrorAction SilentlyContinue) {
    Write-Host "✓ Using Node.js http-server" -ForegroundColor Green
    npx -y http-server -p $PORT
    exit
}

Write-Host "❌ No HTTP server found!" -ForegroundColor Red
Write-Host ""
Write-Host "Please install one of the following:"
Write-Host "  - Python 3 (recommended): https://www.python.org/downloads/"
Write-Host "  - Node.js: https://nodejs.org/"
Write-Host "  - PHP: https://www.php.net/downloads"
Write-Host ""
Write-Host "Or simply double-click 'costco-dashboard.html' to open it directly!"
Read-Host "Press Enter to exit"

