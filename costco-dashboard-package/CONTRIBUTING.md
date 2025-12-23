# Contributing to Costco Expense Dashboard

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## 🤝 Code of Conduct

This project adheres to a Code of Conduct that all contributors are expected to follow. Please read [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) before contributing.

## 🚀 How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:

- **Clear title and description** of the bug
- **Steps to reproduce** the issue
- **Expected behavior** vs **actual behavior**
- **Screenshots** (if applicable)
- **Browser and OS** information
- **Console errors** (if any)

### Suggesting Features

We welcome feature suggestions! Please create an issue with:

- **Clear description** of the feature
- **Use case** - why would this be useful?
- **Possible implementation** (if you have ideas)

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/amazing-feature`)
3. **Make your changes**
4. **Test thoroughly** on multiple browsers/platforms
5. **Commit your changes** with clear commit messages
6. **Push to your branch** (`git push origin feature/amazing-feature`)
7. **Open a Pull Request**

### Development Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/costco-dashboard-package.git
   cd costco-dashboard-package
   ```

2. No build process required - it's a pure HTML/JS project!

3. Test locally:
   - Open `costco-dashboard.html` directly, or
   - Run `./start-server.sh` (macOS/Linux) or `start-server.bat` (Windows)

## 📝 Coding Standards

### JavaScript

- Use **modern ES6+** syntax
- Follow **consistent naming conventions**:
  - `camelCase` for variables and functions
  - `UPPER_SNAKE_CASE` for constants
  - `PascalCase` for classes (if any)
- Add **comments** for complex logic
- Keep functions **focused and small**
- Use **meaningful variable names**

### HTML/CSS

- Use **semantic HTML**
- Follow **BEM naming** for CSS classes (if adding new styles)
- Keep styles **organized and commented**
- Ensure **accessibility** (ARIA labels, alt text, etc.)

### Code Organization

- Group related functions together
- Use clear section comments
- Keep files focused on a single purpose

## 🧪 Testing

Before submitting a PR, please test:

- [ ] Works in Chrome/Edge
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works on mobile devices (responsive)
- [ ] No console errors
- [ ] All features work as expected
- [ ] Works in standalone mode (no server)
- [ ] Works in server mode

## 📋 Pull Request Checklist

- [ ] Code follows the project's style guidelines
- [ ] Self-review completed
- [ ] Comments added for complex code
- [ ] Documentation updated (if needed)
- [ ] No new warnings or errors
- [ ] Tested on multiple browsers
- [ ] Tested on multiple platforms (if applicable)

## 🎯 Areas for Contribution

We welcome contributions in these areas:

- **Bug fixes** - Any issues you find
- **Performance improvements** - Optimize chart rendering, data processing
- **New visualizations** - Additional chart types
- **UI/UX improvements** - Better user experience
- **Documentation** - Improve guides and README
- **Accessibility** - Make it more accessible
- **Internationalization** - Support for other languages
- **Mobile optimization** - Better mobile experience

## 📚 Documentation

- Update README.md if adding new features
- Add comments to complex code sections
- Update CHANGELOG.md with your changes

## ❓ Questions?

If you have questions:

1. Check existing issues and PRs
2. Create a new issue with the `question` label
3. Be patient and respectful

## 🙏 Thank You!

Your contributions make this project better for everyone. We appreciate your time and effort!

