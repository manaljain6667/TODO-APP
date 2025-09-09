# Todo Tracker Desktop

A beautiful, modern desktop todo tracker built with Electron. **Click on any todo to mark it as completed!**

## ✨ Features

- ✅ **Click to Complete**: Click any todo to toggle completion status
- ➕ **Quick Add**: Type and press Enter or click the + button
- 🔍 **Smart Filtering**: View All, Pending, or Completed tasks
- 📊 **Live Statistics**: Real-time counters for your progress
- 💾 **Auto-Save**: Todos persist automatically between sessions
- ⌨️ **Keyboard Shortcuts**: Cmd/Ctrl+N for new todo
- 🗑️ **Easy Delete**: Remove individual or all completed todos
- 🎨 **Modern UI**: Beautiful interface with smooth animations

## 🚀 Quick Start

### Install & Run
```bash
# Install dependencies
npm install

# Launch the app
npm start

# Install as desktop application
npm run install-desktop
```

### CLI Tool
```bash
# Use the built-in CLI
./bin/todo-tracker.js install    # Install to desktop
./bin/todo-tracker.js launch     # Launch app
./bin/todo-tracker.js build      # Build distributables
```

## 📱 How to Use

1. **Add Todo**: Type in the input field and press Enter
2. **Mark Complete**: Click anywhere on a todo item
3. **Delete Todo**: Hover and click the delete button
4. **Filter View**: Use All/Pending/Completed buttons
5. **Clear Done**: Remove all completed tasks at once

## 🛠️ Development

```bash
npm run dev          # Development mode with DevTools
npm run build        # Build for all platforms
npm run build:mac    # Build for macOS (.dmg)
npm run build:win    # Build for Windows (.exe)
npm run build:linux  # Build for Linux (.AppImage)
```

## 📦 Distribution

See [INSTALL.md](INSTALL.md) for detailed installation and sharing instructions.

## 📁 Project Structure

```
todo-tracker-desktop/
├── bin/              # CLI executable
├── scripts/          # Installation scripts
├── resources/        # Assets and icons
├── main.js           # Electron main process
├── renderer.js       # Frontend logic
├── index.html        # UI structure
├── styles.css        # Styling
└── todos.json        # Data storage (auto-created)
```
