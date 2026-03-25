// Logger Utility Module

const fs = require('fs');
const path = require('path');

// Log file path
const LOG_FILE = path.join(__dirname, '../../logs', 'sentinel.log');

// Ensure logs directory exists
const logsDir = path.dirname(LOG_FILE);
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

/**
 * Log a message with timestamp
 * @param {string} message - The message to log
 * @param {string} level - Log level (info, warn, error)
 */
function logMessage(message, level = 'info') {
    const timestamp = new Date().toISOString();
    const logEntry = `[${timestamp}] [${level.toUpperCase()}] ${message}\n`;

    // Console log for development
    console.log(logEntry.trim());

    // Write to file
    try {
        fs.appendFileSync(LOG_FILE, logEntry);
    } catch (error) {
        console.error('Failed to write to log file:', error);
    }
}

/**
 * Log security events
 * @param {string} event - Security event description
 * @param {object} details - Additional details
 */
function logSecurityEvent(event, details = {}) {
    const message = `SECURITY: ${event} - ${JSON.stringify(details)}`;
    logMessage(message, 'warn');
}

/**
 * Get recent logs
 * @param {number} lines - Number of lines to retrieve
 * @returns {string[]} - Array of log lines
 */
function getRecentLogs(lines = 50) {
    try {
        const content = fs.readFileSync(LOG_FILE, 'utf8');
        const logLines = content.trim().split('\n');
        return logLines.slice(-lines);
    } catch (error) {
        return [`Error reading logs: ${error.message}`];
    }
}

module.exports = {
    logMessage,
    logSecurityEvent,
    getRecentLogs
};