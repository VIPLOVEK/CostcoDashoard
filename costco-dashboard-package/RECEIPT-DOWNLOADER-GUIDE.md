# 📥 Costco Receipt Downloader Guide

## Overview

The Costco Receipt Downloader is an enhanced script that downloads your Costco purchase history for use with the Costco Expense Dashboard.

## ✨ Features

- ✅ **Error Handling**: Robust error handling with retry logic
- ✅ **Date Validation**: Validates date ranges before making requests
- ✅ **Progress Indicators**: Shows progress in console
- ✅ **Authentication Check**: Verifies you're logged in before attempting download
- ✅ **Summary Statistics**: Shows receipt count, total spent, and item count
- ✅ **Flexible Date Ranges**: Download any date range you need
- ✅ **Multiple Functions**: Convenience functions for common use cases
- ✅ **Clean Code**: Removed duplicates, improved structure

## 🚀 Quick Start

### Step 1: Navigate to Costco Order Status

1. Go to: **https://www.costco.com/OrderStatusCmd**
2. Make sure you're **logged in** to your Costco account
3. Wait for the page to fully load

### Step 2: Open Browser Console

- **Chrome/Edge**: Press `F12` or `Ctrl+Shift+J` (Windows) / `Cmd+Option+J` (Mac)
- **Firefox**: Press `F12` or `Ctrl+Shift+K` (Windows) / `Cmd+Option+K` (Mac)
- **Safari**: Enable Developer menu first, then press `Cmd+Option+C`

### Step 3: Copy and Paste Script

1. Open the file: `download-costco-receipts.js`
2. Copy the **entire contents**
3. Paste into the browser console
4. Press `Enter`

### Step 4: Download Receipts

The script will automatically show available commands. Use one of these:

```javascript
// Download all receipts (last 2 years)
downloadAll()

// Download specific date range
downloadCostcoReceipts({
    startDate: "01/01/2024",
    endDate: "12/31/2024"
})

// Download specific year
downloadYear(2024)

// Download last 6 months
downloadLastMonths(6)
```

## 📋 Available Functions

### `downloadCostcoReceipts(options)`

Main function to download receipts with custom options.

**Options:**
- `startDate` (string): Start date in MM/DD/YYYY format
- `endDate` (string): End date in MM/DD/YYYY format  
- `filename` (string): Custom filename (optional)
- `showProgress` (boolean): Show progress in console (default: true)

**Example:**
```javascript
downloadCostcoReceipts({
    startDate: "01/01/2024",
    endDate: "12/31/2024",
    filename: "my-costco-2024.json"
})
```

### `downloadYear(year)`

Download all receipts for a specific year.

**Example:**
```javascript
downloadYear(2024)
```

### `downloadLastMonths(months)`

Download receipts for the last N months.

**Example:**
```javascript
downloadLastMonths(6)  // Last 6 months
downloadLastMonths(12) // Last year
```

### `downloadAll()`

Download all available receipts (defaults to last 2 years).

**Example:**
```javascript
downloadAll()
```

## 🔧 Troubleshooting

### "Authentication required!" Error

**Problem:** You're not logged in or the page hasn't loaded properly.

**Solution:**
1. Make sure you're logged into Costco.com
2. Navigate to: https://www.costco.com/OrderStatusCmd
3. Wait for the page to fully load
4. Refresh the page
5. Try again

### "Invalid date" Error

**Problem:** Date format is incorrect.

**Solution:** Use MM/DD/YYYY format:
- ✅ Correct: `"01/15/2024"`
- ❌ Wrong: `"2024-01-15"` or `"15/01/2024"`

### "No receipts found" Warning

**Problem:** No receipts exist for the specified date range.

**Solution:**
1. Check if you have receipts in that date range
2. Try a wider date range
3. Verify you're using the correct Costco account

### Network/Timeout Errors

**Problem:** Connection issues or API timeout.

**Solution:**
- The script automatically retries up to 3 times
- Wait a moment and try again
- Check your internet connection
- Try a smaller date range

### File Not Downloading

**Problem:** Browser blocked the download.

**Solution:**
1. Check browser download settings
2. Allow downloads from costco.com
3. Check if pop-up blocker is enabled
4. Try a different browser

## 📊 What Gets Downloaded

The script downloads a JSON file containing:

- Transaction details (date, time, warehouse, etc.)
- Item arrays (all purchased items)
- Payment information (tender array)
- Tax breakdowns
- Coupons and savings
- Membership information

This format is **perfectly compatible** with the Costco Expense Dashboard!

## 💡 Tips & Best Practices

### 1. Start with Recent Data
```javascript
// Download last 3 months first to test
downloadLastMonths(3)
```

### 2. Use Specific Date Ranges
```javascript
// Download specific quarter
downloadCostcoReceipts({
    startDate: "01/01/2024",
    endDate: "03/31/2024"
})
```

### 3. Organize by Year
```javascript
// Download each year separately
downloadYear(2022)
downloadYear(2023)
downloadYear(2024)
```

### 4. Custom Filenames
```javascript
downloadCostcoReceipts({
    startDate: "01/01/2024",
    endDate: "12/31/2024",
    filename: "costco-2024-full-year.json"
})
```

### 5. Large Date Ranges
For date ranges over 2 years, the script will warn you. Consider:
- Breaking into smaller chunks
- Downloading by year
- Using monthly downloads

## 🔒 Security & Privacy

- ✅ All data stays on your computer
- ✅ No data is sent to third parties
- ✅ Uses your existing Costco.com session
- ✅ Script runs entirely in your browser
- ✅ JSON file is saved locally

## 📝 Example Workflow

```javascript
// 1. Download all 2024 receipts
downloadYear(2024)

// 2. Download last 3 months for quick analysis
downloadLastMonths(3)

// 3. Download specific date range
downloadCostcoReceipts({
    startDate: "11/01/2024",
    endDate: "12/31/2024",
    filename: "costco-holiday-2024.json"
})
```

## 🎯 Integration with Dashboard

After downloading:

1. **Open the Costco Dashboard**
   - Double-click `costco-dashboard.html`
   - Or use server mode: `./start-server.sh`

2. **Load Your Data**
   - Click "Load JSON File"
   - Select the downloaded JSON file
   - Or drag & drop it onto the page

3. **Analyze Your Spending!**
   - View all visualizations
   - Explore product gallery
   - Review transaction details

## 🆚 Improvements Over Original Script

| Feature | Original | Enhanced |
|---------|----------|----------|
| Error Handling | ❌ Basic | ✅ Comprehensive |
| Date Validation | ❌ None | ✅ Full validation |
| Retry Logic | ❌ No | ✅ 3 retries with backoff |
| Progress Indicators | ❌ Minimal | ✅ Detailed progress |
| Authentication Check | ❌ No | ✅ Pre-flight check |
| Summary Stats | ❌ No | ✅ Receipt count, totals |
| Flexible Dates | ❌ Hardcoded | ✅ Configurable |
| Duplicate Fields | ⚠️ Yes | ✅ Removed |
| Code Quality | ⚠️ Basic | ✅ Clean & documented |

## 📞 Support

If you encounter issues:

1. Check the Troubleshooting section above
2. Verify you're on the correct page
3. Ensure you're logged in
4. Try refreshing the page
5. Check browser console for detailed error messages

## 🎉 Enjoy!

You now have a powerful tool to download and analyze your Costco spending!

