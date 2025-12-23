/**
 * Costco Receipt Downloader - User-Friendly Version
 * 
 * Enhanced script to download Costco receipts for use with the Costco Expense Dashboard
 * 
 * USAGE:
 * 1. Go to https://www.costco.com/OrderStatusCmd
 * 2. Make sure you're logged in
 * 3. Open browser console (F12)
 * 4. Copy and paste this entire script
 * 5. Run: downloadCostcoReceipts(options)
 * 
 * OPTIONS:
 * - startDate: Start date (MM/DD/YYYY, YYYY-MM-DD) - defaults to 2 years ago
 * - endDate: End date (MM/DD/YYYY, YYYY-MM-DD) - defaults to today
 * - filename: Custom filename (optional)
 * - showProgress: Show progress in console (default: true)
 * - showUI: Show visual UI overlay (default: true)
 */

// ============================================================================
// CONSTANTS
// ============================================================================

const API_ENDPOINT = 'https://ecom-api.costco.com/ebusiness/order/v1/orders/graphql';
const CLIENT_IDENTIFIER = '481b1aec-aa3b-454b-b81b-48187e28f205';
const ORDER_STATUS_URL = 'https://www.costco.com/OrderStatusCmd';
const REQUEST_TIMEOUT = 30000; // 30 seconds
const DEFAULT_YEARS_BACK = 2;
const MAX_YEARS_BACK_WARNING = 3;
const LARGE_RANGE_DAYS = 730; // ~2 years
const UI_AUTO_HIDE_DELAY = 5000; // 5 seconds

const UI_COLORS = {
    info: '#666',
    success: '#28a745',
    error: '#dc3545',
    warning: '#ffc107',
    loading: '#667eea',
    primary: '#667eea',
    secondary: '#764ba2'
};

const DEFAULT_CONFIG = {
    startDate: null,
    endDate: null,
    filename: null,
    showProgress: true,
    showUI: true,
    maxRetries: 3,
    retryDelay: 1000
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format date to MM/DD/YYYY format required by Costco API
 */
function formatDateForAPI(date) {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
}

/**
 * Parse date from multiple formats (MM/DD/YYYY, YYYY-MM-DD, or Date object)
 */
function parseDate(dateStr) {
    if (!dateStr) return null;
    
    if (dateStr instanceof Date) {
        return dateStr;
    }
    
    // Try MM/DD/YYYY format
    if (dateStr.includes('/')) {
        const parts = dateStr.split('/');
        if (parts.length === 3) {
            const month = parseInt(parts[0], 10);
            const day = parseInt(parts[1], 10);
            const year = parseInt(parts[2], 10);
            if (!isNaN(month) && !isNaN(day) && !isNaN(year)) {
                return new Date(year, month - 1, day);
            }
        }
    }
    
    // Try YYYY-MM-DD format
    if (dateStr.includes('-')) {
        const parts = dateStr.split('-');
        if (parts.length === 3) {
            const year = parseInt(parts[0], 10);
            const month = parseInt(parts[1], 10);
            const day = parseInt(parts[2], 10);
            if (!isNaN(year) && !isNaN(month) && !isNaN(day)) {
                return new Date(year, month - 1, day);
            }
        }
    }
    
    // Try parsing as ISO string
    const parsed = new Date(dateStr);
    if (!isNaN(parsed.getTime())) {
        return parsed;
    }
    
    throw new Error(`Invalid date format: ${dateStr}. Use MM/DD/YYYY or YYYY-MM-DD`);
}

/**
 * Validate date range with helpful warnings
 */
function validateDateRange(startDate, endDate) {
    let start, end;
    
    try {
        start = parseDate(startDate);
    } catch (e) {
        throw new Error(`Invalid start date: ${startDate}\n\nAccepted formats:\n- MM/DD/YYYY (e.g., 01/15/2024)\n- YYYY-MM-DD (e.g., 2024-01-15)`);
    }
    
    try {
        end = parseDate(endDate);
    } catch (e) {
        throw new Error(`Invalid end date: ${endDate}\n\nAccepted formats:\n- MM/DD/YYYY (e.g., 01/15/2024)\n- YYYY-MM-DD (e.g., 2024-01-15)`);
    }
    
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
        throw new Error(`Invalid date: Please use MM/DD/YYYY or YYYY-MM-DD format.`);
    }
    
    if (start > end) {
        throw new Error(`❌ Invalid Date Range\n\nStart date (${startDate}) must be before end date (${endDate}).\n\nPlease swap the dates or use a valid range.`);
    }
    
    const daysDiff = (end - start) / (1000 * 60 * 60 * 24);
    
    if (daysDiff > LARGE_RANGE_DAYS) {
        console.warn(`%c⚠️  Warning: Date range is ${Math.round(daysDiff)} days (${Math.round(daysDiff / 30)} months). This may take a while.`, 
            'color: #ffc107; font-weight: bold;');
    }
    
    // Check if date is too far in the past
    const today = new Date();
    const yearsAgo = (today - start) / (1000 * 60 * 60 * 24 * 365);
    if (yearsAgo > MAX_YEARS_BACK_WARNING) {
        console.warn(`%c⚠️  Warning: Start date is ${Math.round(yearsAgo)} years ago. Costco may not have receipts that far back.`, 
            'color: #ffc107; font-weight: bold;');
    }
    
    return { start, end, daysDiff };
}

/**
 * Check if required authentication tokens are available
 */
function checkAuthentication() {
    const clientID = localStorage.getItem('clientID');
    const idToken = localStorage.getItem('idToken');
    
    if (!clientID || !idToken) {
        throw new Error(
            '❌ Authentication Required!\n\n' +
            'To fix this:\n' +
            '1. Make sure you are logged into Costco.com\n' +
            `2. Navigate to: ${ORDER_STATUS_URL}\n` +
            '3. Wait for the page to fully load\n' +
            '4. Refresh the page (F5 or Cmd+R)\n' +
            '5. Try running the script again\n\n' +
            '💡 Tip: The script needs to access your session tokens, which are only available on the Order Status page.'
        );
    }
    
    return { clientID, idToken };
}

/**
 * Create error message for API errors
 */
function createAPIErrorMessage(status, retries, maxRetries) {
    const retryInfo = retries < maxRetries ? ` (retrying ${retries + 1}/${maxRetries})` : '';
    
    if (status === 401 || status === 403) {
        return '🔒 Authentication Failed!\n\nYour session may have expired. Please:\n1. Refresh the page (F5 or Cmd+R)\n2. Make sure you\'re still logged in\n3. Try again';
    }
    
    if (status >= 500) {
        return `Server error (${status})${retryInfo}\n\nCostco's servers are having issues. The script will retry automatically.`;
    }
    
    return `HTTP Error ${status}${retryInfo}\n\nThis usually means:\n- Costco's servers are having issues\n- Your connection was interrupted\n- Try again in a few moments`;
}

// ============================================================================
// UI OVERLAY FUNCTIONS
// ============================================================================

let uiOverlay = null;
let progressBar = null;

/**
 * Create UI overlay styles
 */
function getUIStyles() {
    return {
        container: `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border-radius: 12px;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
            padding: 24px;
            min-width: 320px;
            max-width: 400px;
            z-index: 10000;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            border: 2px solid ${UI_COLORS.primary};
        `,
        header: 'display: flex; align-items: center; margin-bottom: 16px;',
        title: 'margin: 0; color: #333; font-size: 18px;',
        closeButton: `
            margin-left: auto;
            background: #f0f0f0;
            border: none;
            border-radius: 50%;
            width: 28px;
            height: 28px;
            cursor: pointer;
            font-size: 18px;
            line-height: 1;
            color: #666;
        `,
        status: 'color: #666; font-size: 14px; line-height: 1.6;',
        progressContainer: `
            margin-top: 12px;
            height: 6px;
            background: #f0f0f0;
            border-radius: 3px;
            overflow: hidden;
            display: none;
        `,
        progressBar: `
            height: 100%;
            background: linear-gradient(90deg, ${UI_COLORS.primary}, ${UI_COLORS.secondary});
            width: 0%;
            transition: width 0.3s ease;
        `
    };
}

/**
 * Create a user-friendly UI overlay
 */
function createUI() {
    if (uiOverlay) {
        uiOverlay.remove();
    }
    
    const styles = getUIStyles();
    uiOverlay = document.createElement('div');
    uiOverlay.id = 'costco-downloader-ui';
    uiOverlay.innerHTML = `
        <div style="${styles.container}">
            <div style="${styles.header}">
                <span style="font-size: 24px; margin-right: 8px;">🛒</span>
                <h3 style="${styles.title}">Costco Receipt Downloader</h3>
                <button id="close-ui" style="${styles.closeButton}">×</button>
            </div>
            <div id="ui-status" style="${styles.status}">
                Ready to download receipts...
            </div>
            <div id="ui-progress" style="${styles.progressContainer}">
                <div id="ui-progress-bar" style="${styles.progressBar}"></div>
            </div>
        </div>
    `;
    
    document.body.appendChild(uiOverlay);
    
    document.getElementById('close-ui').onclick = () => {
        uiOverlay.remove();
        uiOverlay = null;
        progressBar = null;
    };
    
    progressBar = document.getElementById('ui-progress-bar');
}

/**
 * Update UI status message
 */
function updateUIStatus(message, type = 'info') {
    if (!uiOverlay) return;
    
    const statusEl = document.getElementById('ui-status');
    if (!statusEl) return;
    
    statusEl.style.color = UI_COLORS[type] || UI_COLORS.info;
    statusEl.textContent = message;
}

/**
 * Update progress bar (0-100)
 */
function updateProgress(percent) {
    if (!progressBar) return;
    
    const progressContainer = document.getElementById('ui-progress');
    if (!progressContainer) return;
    
    progressContainer.style.display = 'block';
    progressBar.style.width = Math.min(100, Math.max(0, percent)) + '%';
}

/**
 * Hide progress bar
 */
function hideProgress() {
    if (!progressBar) return;
    const progressContainer = document.getElementById('ui-progress');
    if (progressContainer) {
        progressContainer.style.display = 'none';
    }
}

/**
 * Auto-hide UI overlay after delay
 */
function autoHideUI() {
    if (!uiOverlay) return;
    
    setTimeout(() => {
        if (uiOverlay) {
            uiOverlay.style.opacity = '0';
            uiOverlay.style.transition = 'opacity 0.5s';
            setTimeout(() => {
                if (uiOverlay) {
                    uiOverlay.remove();
                    uiOverlay = null;
                    progressBar = null;
                }
            }, 500);
        }
    }, UI_AUTO_HIDE_DELAY);
}

// ============================================================================
// GRAPHQL QUERY
// ============================================================================

/**
 * Get GraphQL query for fetching receipts
 */
function getReceiptsQuery() {
    return `
        query receipts($startDate: String!, $endDate: String!) {
            receipts(startDate: $startDate, endDate: $endDate) {
                warehouseName
                documentType
                transactionDateTime
                transactionDate
                companyNumber
                warehouseNumber
                operatorNumber
                warehouseShortName
                registerNumber
                transactionNumber
                transactionType
                transactionBarcode
                total
                warehouseAddress1
                warehouseAddress2
                warehouseCity
                warehouseState
                warehouseCountry
                warehousePostalCode
                totalItemCount
                subTotal
                taxes
                itemArray {
                    itemNumber
                    itemDescription01
                    frenchItemDescription1
                    itemDescription02
                    frenchItemDescription2
                    itemIdentifier
                    unit
                    amount
                    taxFlag
                    merchantID
                    entryMethod
                }
                tenderArray {
                    tenderTypeCode
                    tenderDescription
                    amountTender
                    displayAccountNumber
                    sequenceNumber
                    approvalNumber
                    responseCode
                    transactionID
                    merchantID
                    entryMethod
                }
                couponArray {
                    upcnumberCoupon
                    voidflagCoupon
                    refundflagCoupon
                    taxflagCoupon
                    amountCoupon
                }
                subTaxes {
                    tax1
                    tax2
                    tax3
                    tax4
                    aTaxPercent
                    aTaxLegend
                    aTaxAmount
                    bTaxPercent
                    bTaxLegend
                    bTaxAmount
                    cTaxPercent
                    cTaxLegend
                    cTaxAmount
                    dTaxAmount
                }
                instantSavings
                membershipNumber
            }
        }
    `.replace(/\s+/g, ' ');
}

// ============================================================================
// API FUNCTIONS
// ============================================================================

/**
 * Handle retry logic for failed requests
 */
function handleRetry(errorType, status, retries, startDate, endDate, onProgress, resolve, reject) {
    if (retries < DEFAULT_CONFIG.maxRetries) {
        const retryNum = retries + 1;
        const retryMsg = `⚠️  ${errorType}, retrying... (${retryNum}/${DEFAULT_CONFIG.maxRetries})`;
        console.warn(retryMsg);
        
        if (onProgress) {
            updateUIStatus(retryMsg, 'warning');
        }
        
        setTimeout(() => {
            fetchReceipts(startDate, endDate, retries + 1, onProgress)
                .then(resolve)
                .catch(reject);
        }, DEFAULT_CONFIG.retryDelay * (retries + 1));
    } else {
        const errorMsg = errorType === 'Network error' 
            ? '🌐 Network Error\n\nCould not connect to Costco API. Check your internet connection and try again.'
            : '⏱️  Request Timeout\n\nThe API took too long to respond. This might be due to:\n- A large date range\n- Slow internet connection\n- Costco servers being busy\n\nTry a smaller date range or try again later.';
        reject(new Error(errorMsg));
    }
}

/**
 * Fetch receipts from Costco API with retry logic
 */
async function fetchReceipts(startDate, endDate, retries = 0, onProgress = null) {
    const { clientID, idToken } = checkAuthentication();
    
    if (onProgress) {
        onProgress(10 + (retries * 5));
    }
    
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.responseType = 'json';
        xhr.timeout = REQUEST_TIMEOUT;
        
        xhr.open('POST', API_ENDPOINT);
        
        // Set required headers
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.setRequestHeader('Costco.Env', 'ecom');
        xhr.setRequestHeader('Costco.Service', 'restOrders');
        xhr.setRequestHeader('Costco-X-Wcs-Clientid', clientID);
        xhr.setRequestHeader('Client-Identifier', CLIENT_IDENTIFIER);
        xhr.setRequestHeader('Costco-X-Authorization', `Bearer ${idToken}`);
        
        const query = {
            query: getReceiptsQuery(),
            variables: { startDate, endDate }
        };
        
        xhr.onload = function() {
            if (xhr.status === 200) {
                const response = xhr.response;
                
                if (response.errors) {
                    const errorDetails = response.errors.map(e => e.message || JSON.stringify(e)).join(', ');
                    reject(new Error(`API Error: ${errorDetails}\n\nThis might mean:\n- Your session expired (try refreshing the page)\n- The date range is invalid\n- Costco's API is temporarily unavailable`));
                    return;
                }
                
                if (!response.data?.receipts) {
                    reject(new Error('Invalid response from Costco API. The response format may have changed.'));
                    return;
                }
                
                if (onProgress) {
                    onProgress(90);
                }
                
                resolve(response.data.receipts);
            } else if (xhr.status === 401 || xhr.status === 403) {
                reject(new Error(createAPIErrorMessage(xhr.status, retries, DEFAULT_CONFIG.maxRetries)));
            } else if (xhr.status >= 500 && retries < DEFAULT_CONFIG.maxRetries) {
                handleRetry(`Server error (${xhr.status})`, xhr.status, retries, startDate, endDate, onProgress, resolve, reject);
            } else {
                reject(new Error(createAPIErrorMessage(xhr.status, retries, DEFAULT_CONFIG.maxRetries)));
            }
        };
        
        xhr.onerror = function() {
            handleRetry('Network error', null, retries, startDate, endDate, onProgress, resolve, reject);
        };
        
        xhr.ontimeout = function() {
            handleRetry('Request timeout', null, retries, startDate, endDate, onProgress, resolve, reject);
        };
        
        try {
            xhr.send(JSON.stringify(query));
        } catch (error) {
            reject(new Error(`Failed to send request: ${error.message}`));
        }
    });
}

// ============================================================================
// MAIN DOWNLOAD FUNCTION
// ============================================================================

/**
 * Calculate receipt statistics
 */
function calculateReceiptStats(receipts) {
    const salesReceipts = receipts.filter(r => r.transactionType === 'Sales');
    const refundReceipts = receipts.filter(r => r.transactionType === 'Refund');
    
    return {
        total: receipts.length,
        sales: salesReceipts.length,
        refunds: refundReceipts.length,
        totalSpent: salesReceipts.reduce((sum, r) => sum + Math.abs(r.total || 0), 0),
        totalItems: receipts.reduce((sum, r) => sum + Math.abs(r.totalItemCount || 0), 0)
    };
}

/**
 * Download file to user's computer
 */
function downloadFile(data, filename) {
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = filename;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

/**
 * Log formatted console messages
 */
function logMessage(message, style = '') {
    if (style) {
        console.log(`%c${message}`, style);
    } else {
        console.log(message);
    }
}

/**
 * Download receipts and save as JSON file
 */
async function downloadCostcoReceipts(options = {}) {
    const config = { ...DEFAULT_CONFIG, ...options };
    
    if (config.showUI) {
        createUI();
        updateUIStatus('Initializing...', 'loading');
        updateProgress(0);
    }
    
    try {
        if (config.showProgress) {
            logMessage('🛒 Costco Receipt Downloader', 'font-size: 16px; font-weight: bold; color: #667eea;');
            console.log('════════════════════════════════════════');
        }
        
        if (config.showUI) {
            updateUIStatus('Checking authentication...', 'loading');
            updateProgress(5);
        }
        
        checkAuthentication();
        
        // Set up date range
        let endDate, startDate;
        try {
            endDate = config.endDate ? parseDate(config.endDate) : new Date();
            startDate = config.startDate 
                ? parseDate(config.startDate) 
                : new Date(endDate.getFullYear() - DEFAULT_YEARS_BACK, endDate.getMonth(), endDate.getDate());
        } catch (dateError) {
            const errorMsg = `Invalid date format: ${dateError.message}\n\nAccepted formats:\n- MM/DD/YYYY (e.g., 01/15/2024)\n- YYYY-MM-DD (e.g., 2024-01-15)\n- Or use: downloadYear(2024) or downloadLastMonths(6)`;
            if (config.showUI) {
                updateUIStatus('❌ Invalid date format', 'error');
                hideProgress();
            }
            throw new Error(errorMsg);
        }
        
        const startDateStr = formatDateForAPI(startDate);
        const endDateStr = formatDateForAPI(endDate);
        const validation = validateDateRange(startDateStr, endDateStr);
        
        if (config.showProgress) {
            console.log(`📅 Date Range: ${startDateStr} to ${endDateStr} (${Math.round(validation.daysDiff)} days)`);
        }
        
        if (config.showUI) {
            updateUIStatus(`Fetching receipts from ${startDateStr} to ${endDateStr}...`, 'loading');
            updateProgress(10);
        }
        
        if (config.showProgress) {
            console.log('⏳ Fetching receipts from Costco API...');
        }
        
        const onProgress = config.showUI ? updateProgress : null;
        const receipts = await fetchReceipts(startDateStr, endDateStr, 0, onProgress);
        
        if (config.showUI) {
            updateProgress(95);
            updateUIStatus(`Found ${receipts.length} receipt(s)`, 'success');
        }
        
        if (config.showProgress) {
            logMessage(`✅ Successfully fetched ${receipts.length} receipt(s)`, 'color: #28a745; font-weight: bold;');
        }
        
        if (receipts.length === 0) {
            const warningMsg = `⚠️  No receipts found for ${startDateStr} to ${endDateStr}\n\nTry:\n- Expanding your date range\n- Checking if you have receipts in that period\n- Using downloadAll() to get all available receipts`;
            if (config.showUI) {
                updateUIStatus('No receipts found for this date range', 'warning');
                hideProgress();
            }
            console.warn(warningMsg);
            return null;
        }
        
        const stats = calculateReceiptStats(receipts);
        
        if (config.showUI) {
            updateUIStatus(`Processing ${receipts.length} receipts...`, 'loading');
        }
        
        if (config.showProgress) {
            logMessage('📊 Summary:', 'font-weight: bold;');
            console.log(`   - Total Transactions: ${stats.total} (${stats.sales} sales, ${stats.refunds} refunds)`);
            console.log(`   - Total Spent: $${stats.totalSpent.toFixed(2)}`);
            console.log(`   - Total Items: ${stats.totalItems}`);
        }
        
        const filename = config.filename || `costco-${endDate.toISOString().replace(/[:.]/g, '-')}.json`;
        
        if (config.showUI) {
            updateUIStatus('Preparing download...', 'loading');
            updateProgress(98);
        }
        
        const jsonData = JSON.stringify(receipts, null, 2);
        downloadFile(jsonData, filename);
        
        if (config.showUI) {
            updateProgress(100);
            updateUIStatus(`✅ Downloaded: ${filename}`, 'success');
            autoHideUI();
        }
        
        if (config.showProgress) {
            logMessage(`💾 File saved: ${filename}`, 'color: #667eea; font-weight: bold;');
            console.log('════════════════════════════════════════');
            logMessage('✅ Download complete!', 'color: #28a745; font-weight: bold; font-size: 14px;');
            console.log('\n📋 Next steps:');
            console.log('   1. Open the Costco Dashboard');
            console.log('   2. Load the downloaded JSON file');
            console.log('   3. Analyze your spending!');
        }
        
        return {
            filename,
            receiptCount: stats.total,
            totalSpent: stats.totalSpent,
            totalItems: stats.totalItems,
            dateRange: { start: startDateStr, end: endDateStr }
        };
        
    } catch (error) {
        if (config.showUI) {
            updateUIStatus('❌ Error occurred', 'error');
            hideProgress();
            
            setTimeout(() => {
                if (uiOverlay) {
                    const statusEl = document.getElementById('ui-status');
                    if (statusEl) {
                        statusEl.innerHTML = `❌ ${error.message.split('\n')[0]}<br><small style="color: #999;">Check console for details</small>`;
                    }
                }
            }, 100);
        }
        
        logMessage('❌ Error:', 'color: #dc3545; font-weight: bold; font-size: 14px;');
        console.error(error.message);
        
        if (error.message.includes('\n')) {
            console.error('\n' + error.message);
        }
        
        throw error;
    }
}

// ============================================================================
// CONVENIENCE FUNCTIONS
// ============================================================================

/**
 * Download receipts for a specific year
 */
async function downloadYear(year) {
    if (!year || isNaN(year) || year < 2000 || year > new Date().getFullYear() + 1) {
        throw new Error(`Invalid year: ${year}. Please provide a valid year (e.g., 2024).`);
    }
    return downloadCostcoReceipts({
        startDate: `01/01/${year}`,
        endDate: `12/31/${year}`
    });
}

/**
 * Download receipts for the last N months
 */
async function downloadLastMonths(months) {
    if (!months || isNaN(months) || months < 1 || months > 60) {
        throw new Error(`Invalid months: ${months}. Please provide a number between 1 and 60.`);
    }
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - months);
    return downloadCostcoReceipts({
        startDate: formatDateForAPI(startDate),
        endDate: formatDateForAPI(endDate)
    });
}

/**
 * Download all available receipts (last 2 years)
 */
async function downloadAll() {
    return downloadCostcoReceipts();
}

// ============================================================================
// INITIALIZATION
// ============================================================================

// Make functions available globally
window.downloadCostcoReceipts = downloadCostcoReceipts;
window.downloadYear = downloadYear;
window.downloadLastMonths = downloadLastMonths;
window.downloadAll = downloadAll;

// Enhanced console welcome message
logMessage('✅ Costco Receipt Downloader Loaded!', 'font-size: 16px; font-weight: bold; color: #28a745; background: #f0f8f0; padding: 8px; border-radius: 4px;');
console.log('\n%c📖 Quick Start Commands:', 'font-weight: bold; color: #667eea;');
console.log('%c   downloadAll()', 'color: #667eea; font-weight: bold;', '- Download last 2 years');
console.log('%c   downloadYear(2024)', 'color: #667eea; font-weight: bold;', '- Download specific year');
console.log('%c   downloadLastMonths(6)', 'color: #667eea; font-weight: bold;', '- Download last 6 months');
console.log('\n%c📅 Custom Date Range:', 'font-weight: bold; color: #667eea;');
console.log('   downloadCostcoReceipts({');
console.log('     startDate: "01/01/2024",  // or "2024-01-01"');
console.log('     endDate: "12/31/2024"      // or "2024-12-31"');
console.log('   })');
console.log('\n%c💡 Tips:', 'font-weight: bold; color: #ffc107;');
console.log('   • Accepts MM/DD/YYYY or YYYY-MM-DD date formats');
console.log('   • Visual progress indicator shows in top-right corner');
console.log('   • Large date ranges may take longer to process');
console.log(`   • Make sure you're on ${ORDER_STATUS_URL}`);
console.log('\n%c🚀 Try it now:', 'font-weight: bold; color: #28a745;');
console.log('   downloadAll()');
