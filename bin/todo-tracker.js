#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const path = require('path');
const fs = require('fs');
const { spawn } = require('child_process');

const program = new Command();

program
  .name('todo-tracker')
  .description('A beautiful desktop todo tracker application')
  .version('1.0.0');

program
  .command('install')
  .description('Install Todo Tracker as a desktop application')
  .option('-g, --global', 'Install globally for all users')
  .action(async (options) => {
    console.log(chalk.blue('🚀 Installing Todo Tracker Desktop...'));
    
    try {
      const installScript = path.join(__dirname, '..', 'scripts', 'install-desktop.js');
      const child = spawn('node', [installScript], { 
        stdio: 'inherit',
        env: { ...process.env, GLOBAL_INSTALL: options.global ? 'true' : 'false' }
      });
      
      child.on('close', (code) => {
        if (code === 0) {
          console.log(chalk.green('✅ Todo Tracker installed successfully!'));
          console.log(chalk.yellow('You can now launch it from your applications or desktop shortcut.'));
        } else {
          console.log(chalk.red('❌ Installation failed.'));
        }
      });
    } catch (error) {
      console.error(chalk.red('Error during installation:'), error.message);
    }
  });

program
  .command('launch')
  .description('Launch Todo Tracker application')
  .action(() => {
    console.log(chalk.blue('🚀 Launching Todo Tracker...'));
    
    const appPath = path.join(__dirname, '..');
    const child = spawn('npm', ['start'], { 
      cwd: appPath,
      stdio: 'inherit'
    });
    
    child.on('error', (error) => {
      console.error(chalk.red('Failed to launch Todo Tracker:'), error.message);
      console.log(chalk.yellow('Try running: npm install first'));
    });
  });

program
  .command('uninstall')
  .description('Uninstall Todo Tracker from desktop')
  .action(() => {
    console.log(chalk.blue('🗑️  Uninstalling Todo Tracker...'));
    
    try {
      const uninstallScript = path.join(__dirname, '..', 'scripts', 'uninstall-desktop.js');
      const child = spawn('node', [uninstallScript], { stdio: 'inherit' });
      
      child.on('close', (code) => {
        if (code === 0) {
          console.log(chalk.green('✅ Todo Tracker uninstalled successfully!'));
        } else {
          console.log(chalk.red('❌ Uninstallation failed.'));
        }
      });
    } catch (error) {
      console.error(chalk.red('Error during uninstallation:'), error.message);
    }
  });

program
  .command('build')
  .description('Build Todo Tracker for distribution')
  .option('-p, --platform <platform>', 'Target platform (mac, win, linux, all)', 'all')
  .action((options) => {
    console.log(chalk.blue(`🔨 Building Todo Tracker for ${options.platform}...`));
    
    const appPath = path.join(__dirname, '..');
    let buildCommand;
    
    switch (options.platform) {
      case 'mac':
        buildCommand = 'build:mac';
        break;
      case 'win':
        buildCommand = 'build:win';
        break;
      case 'linux':
        buildCommand = 'build:linux';
        break;
      default:
        buildCommand = 'build';
    }
    
    const child = spawn('npm', ['run', buildCommand], { 
      cwd: appPath,
      stdio: 'inherit'
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        console.log(chalk.green('✅ Build completed successfully!'));
        console.log(chalk.yellow('Check the dist/ folder for the built application.'));
      } else {
        console.log(chalk.red('❌ Build failed.'));
      }
    });
  });

program.parse();
