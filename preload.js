const { contextBridge, ipcRenderer } = require('electron');
const path = require('path');

// Import security and utility modules
const urlChecker = require(path.join(__dirname, 'src', 'security', 'urlChecker.js'));
const logger = require(path.join(__dirname, 'src', 'utils', 'logger.js'));

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // Security functions
  isURLSafe: urlChecker.isURLSafe,
  getSecurityScore: urlChecker.getSecurityScore,

  // Logging
  logMessage: logger.logMessage,

  // IPC communication
  sendToMain: (channel, data) => {
    // Whitelist of valid channels
    const validChannels = ['load-url', 'log-message'];
    if (validChannels.includes(channel)) {
      ipcRenderer.send(channel, data);
    }
  },
  // Receive messages from main process
  onFromMain: (channel, func) => {
    const validChannels = ['url-loaded', 'security-check'];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => func(...args));
    }
  },
  // Remove all listeners for a channel
  removeAllListeners: (channel) => {
    const validChannels = ['url-loaded', 'security-check'];
    if (validChannels.includes(channel)) {
      ipcRenderer.removeAllListeners(channel);
    }
  }
});