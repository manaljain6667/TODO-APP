#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('Setting up Todo Tracker...');

// Create todos.json if it doesn't exist
const todosPath = path.join(__dirname, '..', 'todos.json');
if (!fs.existsSync(todosPath)) {
  fs.writeFileSync(todosPath, JSON.stringify([], null, 2));
  console.log('✅ Created todos.json file');
}

// Make scripts executable
const scriptsDir = path.join(__dirname);
const scripts = ['install-desktop.js', 'uninstall-desktop.js'];

scripts.forEach(script => {
  const scriptPath = path.join(scriptsDir, script);
  if (fs.existsSync(scriptPath)) {
    fs.chmodSync(scriptPath, '755');
  }
});

console.log('✅ Todo Tracker setup completed!');
