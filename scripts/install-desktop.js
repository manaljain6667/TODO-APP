#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

const platform = os.platform();
const appName = 'Todo Tracker';
const appPath = path.resolve(__dirname, '..');

async function installDesktop() {
  console.log('Installing Todo Tracker as desktop application...');
  
  try {
    // Switch to Node.js 20 using fnm
    try {
      execSync('fnm use 20', { stdio: 'inherit' });
      console.log('✅ Switched to Node.js 20');
    } catch (error) {
      console.log('⚠️  Could not switch to Node.js 20 with fnm, continuing with current version');
    }
    
    if (platform === 'darwin') {
      await installMacOS();
    } else if (platform === 'win32') {
      await installWindows();
    } else if (platform === 'linux') {
      await installLinux();
    } else {
      throw new Error(`Unsupported platform: ${platform}`);
    }
    
    console.log('✅ Desktop installation completed!');
  } catch (error) {
    console.error('❌ Installation failed:', error.message);
    process.exit(1);
  }
}

async function installMacOS() {
  const applicationsDir = '/Applications';
  const userApplicationsDir = path.join(os.homedir(), 'Applications');
  const targetDir = process.env.GLOBAL_INSTALL === 'true' ? applicationsDir : userApplicationsDir;
  
  // Ensure target directory exists
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }
  
  const appBundlePath = path.join(targetDir, 'Todo Tracker.app');
  
  // Remove existing installation
  if (fs.existsSync(appBundlePath)) {
    execSync(`rm -rf "${appBundlePath}"`);
  }
  
  // Create app bundle structure
  const contentsDir = path.join(appBundlePath, 'Contents');
  const macosDir = path.join(contentsDir, 'MacOS');
  const resourcesDir = path.join(contentsDir, 'Resources');
  
  fs.mkdirSync(macosDir, { recursive: true });
  fs.mkdirSync(resourcesDir, { recursive: true });
  
  // Create Info.plist
  const infoPlist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>CFBundleExecutable</key>
    <string>TodoTracker</string>
    <key>CFBundleIdentifier</key>
    <string>com.todotracker.desktop</string>
    <key>CFBundleName</key>
    <string>Todo Tracker</string>
    <key>CFBundleDisplayName</key>
    <string>Todo Tracker</string>
    <key>CFBundleVersion</key>
    <string>1.0.0</string>
    <key>CFBundleShortVersionString</key>
    <string>1.0.0</string>
    <key>CFBundleInfoDictionaryVersion</key>
    <string>6.0</string>
    <key>CFBundlePackageType</key>
    <string>APPL</string>
    <key>CFBundleSignature</key>
    <string>????</string>
    <key>LSMinimumSystemVersion</key>
    <string>10.10</string>
    <key>NSHighResolutionCapable</key>
    <true/>
    <key>LSApplicationCategoryType</key>
    <string>public.app-category.productivity</string>
</dict>
</plist>`;
  
  fs.writeFileSync(path.join(contentsDir, 'Info.plist'), infoPlist);
  
  // Create executable script
  const executable = `#!/bin/bash
fnm use 20 2>/dev/null || echo "fnm not found, using current Node.js version"
cd "${appPath}"
if [ ! -d "node_modules" ]; then
    echo "Installing dependencies..."
    npm install
fi
npm start`;
  
  const executablePath = path.join(macosDir, 'TodoTracker');
  fs.writeFileSync(executablePath, executable);
  fs.chmodSync(executablePath, '755');
  
  // Copy icon if exists
  const iconPath = path.join(appPath, 'resources', 'icon.icns');
  if (fs.existsSync(iconPath)) {
    fs.copyFileSync(iconPath, path.join(resourcesDir, 'icon.icns'));
  }
  
  console.log(`✅ Installed to: ${appBundlePath}`);
}

async function installWindows() {
  const startMenuDir = path.join(os.homedir(), 'AppData', 'Roaming', 'Microsoft', 'Windows', 'Start Menu', 'Programs');
  const desktopDir = path.join(os.homedir(), 'Desktop');
  
  // Create batch file for launching
  const batchContent = `@echo off
fnm use 20 2>nul || echo fnm not found, using current Node.js version
cd /d "${appPath}"
if not exist node_modules (
    echo Installing dependencies...
    npm install
)
npm start`;
  
  const batchPath = path.join(startMenuDir, 'Todo Tracker.bat');
  fs.writeFileSync(batchPath, batchContent);
  
  // Create desktop shortcut
  const desktopBatchPath = path.join(desktopDir, 'Todo Tracker.bat');
  fs.writeFileSync(desktopBatchPath, batchContent);
  
  console.log(`✅ Installed shortcuts to Start Menu and Desktop`);
}

async function installLinux() {
  const applicationsDir = path.join(os.homedir(), '.local', 'share', 'applications');
  const desktopDir = path.join(os.homedir(), 'Desktop');
  
  // Ensure applications directory exists
  if (!fs.existsSync(applicationsDir)) {
    fs.mkdirSync(applicationsDir, { recursive: true });
  }
  
  // Create .desktop file
  const desktopEntry = `[Desktop Entry]
Version=1.0
Type=Application
Name=Todo Tracker
Comment=A beautiful desktop todo tracker
Exec=bash -c "fnm use 20 2>/dev/null || echo 'fnm not found'; cd '${appPath}' && [ ! -d node_modules ] && npm install; npm start"
Icon=${path.join(appPath, 'resources', 'icon.png')}
Terminal=false
Categories=Office;Productivity;
StartupNotify=true`;
  
  const desktopFilePath = path.join(applicationsDir, 'todo-tracker.desktop');
  fs.writeFileSync(desktopFilePath, desktopEntry);
  fs.chmodSync(desktopFilePath, '755');
  
  // Create desktop shortcut
  const desktopShortcutPath = path.join(desktopDir, 'todo-tracker.desktop');
  fs.writeFileSync(desktopShortcutPath, desktopEntry);
  fs.chmodSync(desktopShortcutPath, '755');
  
  console.log(`✅ Installed to applications menu and desktop`);
}

// Run installation
installDesktop();
