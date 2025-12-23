#!/bin/bash
# Cross-platform HTTP server launcher for Costco Dashboard
# Works on macOS, Linux, and Windows (with Git Bash/WSL)

PORT=8000
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "🛒 Costco Expense Dashboard Server"
echo "=================================="
echo ""

# Try different HTTP server options
if command -v python3 &> /dev/null; then
    echo "✓ Using Python 3 HTTP server"
    python3 -m http.server $PORT
elif command -v python &> /dev/null; then
    echo "✓ Using Python HTTP server"
    python -m SimpleHTTPServer $PORT 2>/dev/null || python -m http.server $PORT
elif command -v php &> /dev/null; then
    echo "✓ Using PHP built-in server"
    php -S localhost:$PORT
elif command -v ruby &> /dev/null; then
    echo "✓ Using Ruby WEBrick server"
    ruby -run -e httpd . -p $PORT
elif command -v npx &> /dev/null; then
    echo "✓ Using Node.js http-server"
    npx -y http-server -p $PORT
else
    echo "❌ No HTTP server found!"
    echo ""
    echo "Please install one of the following:"
    echo "  - Python 3 (recommended): https://www.python.org/downloads/"
    echo "  - Node.js: https://nodejs.org/"
    echo "  - PHP: https://www.php.net/downloads"
    echo ""
    echo "Or simply open 'costco-dashboard.html' directly in your browser!"
    exit 1
fi

