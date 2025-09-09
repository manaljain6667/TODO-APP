#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const os = require('os');
const { execSync } = require('child_process');

const platform = os.platform();

async function uninstallDesktop() {
  console.log('Uninstalling Todo Tracker from desktop...');
  
  try {
    if (platform === 'darwin') {
      await uninstallMacOS();
    } else if (platform === 'win32') {
      await uninstallWindows();
    } else if (platform === 'linux') {
      await uninstallLinux();
    } else {
      throw new Error(`Unsupported platform: ${platform}`);
    }
    
    console.log('✅ Desktop uninstallation completed!');
  } catch (error) {
    console.error('❌ Uninstallation failed:', error.message);
    process.exit(1);
  }
}

async function uninstallMacOS() {
  const locations = [
    '/Applications/Todo Tracker.app',
    path.join(os.homedir(), 'Applications', 'Todo Tracker.app')
  ];
  
  for (const location of locations) {
    if (fs.existsSync(location)) {
      execSync(`rm -rf "${location}"`);
      console.log(`✅ Removed: ${location}`);
    }
  }
}

async function uninstallWindows() {
  const locations = [
    path.join(os.homedir(), 'AppData', 'Roaming', 'Microsoft', 'Windows', 'Start Menu', 'Programs', 'Todo Tracker.bat'),
    path.join(os.homedir(), 'Desktop', 'Todo Tracker.bat')
  ];
  
  for (const location of locations) {
    if (fs.existsSync(location)) {
      fs.unlinkSync(location);
      console.log(`✅ Removed: ${location}`);
    }
  }
}

async function uninstallLinux() {
  const locations = [
    path.join(os.homedir(), '.local', 'share', 'applications', 'todo-tracker.desktop'),
    path.join(os.homedir(), 'Desktop', 'todo-tracker.desktop')
  ];
  
  for (const location of locations) {
    if (fs.existsSync(location)) {
      fs.unlinkSync(location);
      console.log(`✅ Removed: ${location}`);
    }
  }
}

uninstallDesktop();
