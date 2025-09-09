# Todo Tracker Desktop - Installation Guide

A beautiful, modern desktop todo tracker that you can click todos to mark as completed!

## 🚀 Quick Install (Recommended)

### Method 1: One-Command Install
```bash
# Clone and install
git clone <repository-url> todo-tracker-desktop
cd todo-tracker-desktop
npm install
npm run install-desktop
```

### Method 2: Global CLI Install
```bash
# Install globally to use anywhere
npm install -g todo-tracker-desktop
todo-tracker install
```

## 📦 Manual Installation

### Prerequisites
- Node.js (version 12 or higher)
- npm (comes with Node.js)

### Step 1: Download/Clone
```bash
git clone <repository-url> todo-tracker-desktop
cd todo-tracker-desktop
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Install as Desktop App
```bash
npm run install-desktop
```

## 🖥️ Platform-Specific Installation

### macOS
After installation, you'll find "Todo Tracker.app" in:
- `/Applications/` (global install)
- `~/Applications/` (user install)

You can also:
1. Drag to Dock for quick access
2. Add to Launchpad
3. Use Spotlight search

### Windows
Creates shortcuts in:
- Start Menu
- Desktop
- Double-click to launch

### Linux
Creates `.desktop` files in:
- Applications menu
- Desktop
- Launch from application launcher

## 🛠️ CLI Commands

After global installation, use these commands:

```bash
# Install desktop application
todo-tracker install

# Launch the application
todo-tracker launch

# Build for distribution
todo-tracker build --platform mac
todo-tracker build --platform win
todo-tracker build --platform linux
todo-tracker build --platform all

# Uninstall from desktop
todo-tracker uninstall
```

## 📱 Features

- ✅ **Click to Complete**: Click any todo to mark as done
- ➕ **Quick Add**: Type and press Enter to add todos
- 🔍 **Smart Filtering**: View All, Pending, or Completed tasks
- 📊 **Live Stats**: See your progress in real-time
- 💾 **Auto-Save**: Your todos persist between sessions
- ⌨️ **Keyboard Shortcuts**: Cmd/Ctrl+N for new todo
- 🎨 **Beautiful UI**: Modern, clean interface
- 🗑️ **Easy Delete**: Remove individual or all completed todos

## 🔧 Development

### Run in Development Mode
```bash
npm run dev
```

### Build Distributables
```bash
# Build for current platform
npm run build

# Build for specific platforms
npm run build:mac
npm run build:win
npm run build:linux
```

### Project Structure
```
todo-tracker-desktop/
├── bin/                    # CLI executable
├── scripts/               # Installation scripts
├── resources/            # Icons and assets
├── main.js              # Electron main process
├── renderer.js          # Frontend logic
├── index.html           # UI structure
├── styles.css           # Styling
├── package.json         # Dependencies and config
└── todos.json          # Data storage
```

## 📤 Sharing with Others

### Option 1: Share Source Code
1. Zip the entire project folder
2. Share with others
3. Recipients run: `npm install && npm run install-desktop`

### Option 2: Build Distributables
```bash
# Build platform-specific installers
npm run build:mac    # Creates .dmg for macOS
npm run build:win    # Creates .exe installer for Windows
npm run build:linux  # Creates .AppImage for Linux
```

Share the built files from the `dist/` folder.

### Option 3: NPM Package
```bash
# Publish to npm (if you have npm account)
npm publish

# Others can then install with:
npm install -g your-package-name
```

## 🔍 Troubleshooting

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### App Won't Launch
```bash
# Check Node.js version
node --version  # Should be 12+

# Reinstall dependencies
npm install

# Try launching directly
npm start
```

### Desktop Integration Issues
```bash
# Reinstall desktop integration
npm run install-desktop

# Or use CLI
todo-tracker install
```

### Permission Errors (macOS/Linux)
```bash
# Make scripts executable
chmod +x bin/todo-tracker.js
chmod +x scripts/*.js
```

## 🆘 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Ensure Node.js version is 12 or higher
3. Try reinstalling: `npm install`
4. Check file permissions on macOS/Linux

## 📄 License

MIT License - Feel free to use, modify, and distribute!
