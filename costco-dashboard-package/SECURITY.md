# Security Policy

## Supported Versions

We actively support the latest version of the Costco Expense Dashboard. Security updates will be provided for:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |
| < 1.0   | :x:                |

## Reporting a Vulnerability

We take security vulnerabilities seriously. If you discover a security vulnerability, please follow these steps:

### 1. **Do NOT** create a public GitHub issue

Security vulnerabilities should be reported privately to protect users.

### 2. Report the vulnerability

Please email security concerns to: [INSERT SECURITY EMAIL]

Include the following information:
- **Description** of the vulnerability
- **Steps to reproduce** the issue
- **Potential impact** of the vulnerability
- **Suggested fix** (if you have one)

### 3. Response timeline

- We will acknowledge receipt within **48 hours**
- We will provide an initial assessment within **7 days**
- We will keep you updated on our progress

### 4. Disclosure policy

- We will work with you to understand and resolve the issue
- We will credit you for the discovery (if desired)
- We will coordinate public disclosure after a fix is available

## Security Considerations

### Data Privacy

- **All data processing happens locally** in your browser
- **No data is sent to external servers** (except for product images from Unsplash)
- **JSON files are stored locally** on your computer
- **No tracking or analytics** are included

### Authentication

The receipt downloader script:
- Uses **your existing Costco.com session** tokens
- **Does not store** your credentials
- **Does not transmit** your credentials
- Tokens are only used for API requests to Costco's servers

### Best Practices

When using this tool:

1. **Keep your Costco account secure**
   - Use strong passwords
   - Enable two-factor authentication if available
   - Don't share your account credentials

2. **Protect your data files**
   - JSON files contain your purchase history
   - Store them securely
   - Don't share them publicly

3. **Use trusted sources**
   - Only download from official repositories
   - Verify file integrity if checksums are provided
   - Review code before running scripts

4. **Browser security**
   - Keep your browser updated
   - Use browser extensions cautiously
   - Clear browser data if needed

## Known Security Notes

### External Dependencies

- **Chart.js**: Loaded from CDN (jsdelivr.com) - ensure CDN is trustworthy
- **Product Images**: Fetched from Unsplash API - no authentication required
- **No other external dependencies**

### Local Storage

The receipt downloader uses browser `localStorage` to access:
- `clientID` - Costco session identifier
- `idToken` - Costco authentication token

These are **only accessed** when you run the script on the Costco Order Status page.

## Security Updates

Security updates will be:
- Released as patch versions (e.g., 1.0.1)
- Documented in CHANGELOG.md
- Tagged with security labels in releases

## Questions?

If you have security questions or concerns:
1. Review this document
2. Check existing issues (non-security)
3. Contact security team privately

Thank you for helping keep this project secure!

