# 🛒 Costco Expense Dashboard

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](http://makeapullrequest.com)
[![Open Source](https://img.shields.io/badge/Open%20Source-Yes-green.svg)](https://opensource.org/)

A comprehensive, cross-platform web-based dashboard to analyze your Costco spending data with beautiful visualizations and detailed insights.

**Open Source** • **Zero Dependencies** • **Cross-Platform** • **Privacy-First**

## ✨ Features

- 📊 **Comprehensive Analytics**: Total spending, averages, trends, and more
- 📈 **Interactive Charts**: 15+ different visualizations
- 🖼️ **Product Gallery**: Visual product cards with images
- 📅 **Time Analysis**: Daily, weekly, monthly, and yearly trends
- 🏪 **Location Analysis**: Spending by warehouse
- 🛒 **Product Insights**: Top items, frequency, and price analysis
- 💰 **Tax & Savings**: Detailed tax rate and savings analysis
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile

## 🚀 Quick Start

### Option 1: Standalone (No Server Required)

Simply **double-click** `costco-dashboard.html` to open it in your browser, then use the "Load JSON File" button to select your Costco JSON file.

### Option 2: With Local Server (Recommended)

#### Windows

**Option A:** Double-click `start-server.bat`

**Option B:** Right-click `start-server.ps1` → "Run with PowerShell"

Then open: http://localhost:8000/costco-dashboard.html

#### macOS / Linux

```bash
chmod +x start-server.sh
./start-server.sh
```

Then open: http://localhost:8000/costco-dashboard.html

## 📋 Requirements

### For Standalone Use
- **None!** Just a modern web browser (Chrome, Firefox, Safari, Edge)

### For Server Mode (Optional)
One of the following (usually pre-installed):
- **Python 3** (recommended) - Usually pre-installed on macOS/Linux
- **Python 2** - Legacy support
- **Node.js** - Alternative option
- **PHP** - Alternative option

The launcher scripts will automatically detect and use what's available.

## 📦 Package Contents

```
costco-dashboard-package/
├── costco-dashboard.html           # Main dashboard file
├── download-costco-receipts.js     # Enhanced receipt downloader
├── start-server.sh                 # macOS/Linux launcher
├── start-server.bat                # Windows batch launcher
├── start-server.ps1                # Windows PowerShell launcher
├── README.md                       # Full documentation
├── LAUNCH.md                       # Quick start guide
├── RECEIPT-DOWNLOADER-GUIDE.md     # Downloader instructions
└── Your JSON files go here
```

## 🎯 Usage

### Step 1: Get Your Costco Data

**Option A: Use the Enhanced Downloader (Recommended)**
1. Go to https://www.costco.com/OrderStatusCmd
2. Open browser console (F12)
3. Copy and paste contents of `download-costco-receipts.js`
4. Run: `downloadAll()` or `downloadYear(2024)`
5. See `RECEIPT-DOWNLOADER-GUIDE.md` for details

**Option B: Use Your Existing JSON File**
- Place your Costco JSON file in the same folder as `costco-dashboard.html`

### Step 2: View Your Dashboard

1. **Place your Costco JSON file** in the same folder as `costco-dashboard.html`

2. **Start the server** (optional but recommended):
   - Windows: Run `start-server.bat` or `start-server.ps1`
   - macOS/Linux: Run `./start-server.sh`

3. **Open your browser** and navigate to:
   - With server: http://localhost:8000/costco-dashboard.html
   - Without server: Just open `costco-dashboard.html` directly

4. **Load your data**:
   - If using server: The dashboard will auto-load `costco-*.json` files
   - If standalone: Click "Load JSON File" and select your JSON file

## 📊 Dashboard Sections

### Statistics Overview
- Total spent, transactions, averages
- Spending velocity (daily/weekly/monthly)
- Tax and savings totals

### Spending Overview
- Spending over time (line chart)
- Monthly spending trends
- Spending by warehouse
- Spending by day of week
- Spending by time of day
- Transaction size distribution

### Shopping Patterns
- Transaction types (Sales/Refunds)
- Average items per transaction
- Tax rate analysis
- Savings over time

### Product Analysis
- Product gallery with images
- Top items by total spent
- Top items by frequency
- Most expensive single items

### Transaction Details
- Detailed transaction table
- Recent transactions with full details

## 🔧 Troubleshooting

### "No HTTP server found" Error

**Solution:** The dashboard works perfectly without a server! Just:
1. Double-click `costco-dashboard.html`
2. Click "Load JSON File"
3. Select your JSON file

### Images Not Loading

**Solution:** Product images are fetched from the internet. If you're offline:
- The dashboard will show emoji placeholders instead
- All functionality remains intact

### CORS Errors (File Protocol)

**Solution:** Use the server mode instead of opening the file directly:
- Run the appropriate launcher script
- Access via http://localhost:8000

### Port Already in Use

**Solution:** The server uses port 8000 by default. If it's busy:
- Close other applications using port 8000
- Or modify the PORT variable in the launcher scripts

## 🌐 Browser Compatibility

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

## 📝 Data Format

The dashboard expects Costco receipt JSON files with the following structure:
- Array of transaction objects
- Each transaction contains: `itemArray`, `total`, `taxes`, `transactionDate`, etc.

## 🎨 Features in Detail

### Visualizations
- Line charts for trends
- Bar charts for comparisons
- Pie/Doughnut charts for distributions
- Interactive hover tooltips
- Responsive design

### Analytics
- Real-time calculations
- Statistical summaries
- Trend analysis
- Pattern recognition

### Product Images
- Automatic image fetching
- Emoji fallbacks
- Category-based icons
- Lazy loading

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Please read our [Contributing Guidelines](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md) first.

See [CHANGELOG.md](CHANGELOG.md) for a list of changes.

## 🔒 Security

For security concerns, please see [SECURITY.md](SECURITY.md).

## 🌟 Open Source

This is an open source project. We welcome:
- 🐛 Bug reports
- 💡 Feature suggestions
- 🔧 Pull requests
- 📖 Documentation improvements
- ⭐ Stars and feedback

## 📚 Additional Resources

- [Quick Start Guide](LAUNCH.md)
- [Receipt Downloader Guide](RECEIPT-DOWNLOADER-GUIDE.md)
- [Installation Guide](INSTALL.txt)
- [Package Information](PACKAGE-INFO.md)
- [Changelog](CHANGELOG.md)

## 🤝 Support

For issues or questions:
1. Check the Troubleshooting section above
2. Ensure your JSON file is valid
3. Try the standalone mode if server mode fails

## 🎉 Enjoy!

Your Costco spending insights are just a click away!

