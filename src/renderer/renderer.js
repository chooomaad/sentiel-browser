// Sentinel Browser Renderer Script

const { isURLSafe, getSecurityScore, logMessage } = window.electronAPI;
const webview = document.getElementById('webview');
const urlInput = document.getElementById('url-input');
const goBtn = document.getElementById('go-btn');
const backBtn = document.getElementById('back-btn');
const forwardBtn = document.getElementById('forward-btn');
const refreshBtn = document.getElementById('refresh-btn');
const securityIndicator = document.getElementById('security-indicator');
const securityIcon = document.getElementById('security-icon');
const securityScore = document.getElementById('security-score');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    updateUI('safe', 100);
    logMessage('Browser initialized');
});

// Setup event listeners
function setupEventListeners() {
    goBtn.addEventListener('click', loadURL);
    urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            loadURL();
        }
    });

    backBtn.addEventListener('click', () => {
        if (webview.canGoBack()) {
            webview.goBack();
        }
    });

    forwardBtn.addEventListener('click', () => {
        if (webview.canGoForward()) {
            webview.goForward();
        }
    });

    refreshBtn.addEventListener('click', () => {
        webview.reload();
    });

    webview.addEventListener('did-navigate', (e) => {
        urlInput.value = e.url;
        checkAndUpdateSecurity(e.url);
    });

    webview.addEventListener('did-fail-load', (e) => {
        if (e.errorCode !== -3) { // Ignore aborted loads
            logMessage(`Failed to load: ${e.validatedURL}, Error: ${e.errorDescription}`);
        }
    });
}

// Load URL with security check
function loadURL() {
    const url = urlInput.value.trim();

    if (!url) return;

    // Add protocol if missing
    let fullUrl = url;
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        fullUrl = 'https://' + url;
    }

    // Check security before loading
    if (!isURLSafe(fullUrl)) {
        alert('This URL is blocked for security reasons.');
        logMessage(`Blocked URL: ${fullUrl}`);
        return;
    }

    // Load the URL
    webview.src = fullUrl;
    logMessage(`Loading URL: ${fullUrl}`);
}

// Check security and update UI
function checkAndUpdateSecurity(url) {
    const safe = isURLSafe(url);
    const score = getSecurityScore(url);

    let status = 'safe';
    let icon = '🟢';

    if (score < 30) {
        status = 'dangerous';
        icon = '🔴';
    } else if (score < 70) {
        status = 'medium';
        icon = '🟡';
    }

    updateUI(status, score, icon);

    if (!safe) {
        logMessage(`Security warning for URL: ${url}, Score: ${score}`);
    }
}

// Update security UI
function updateUI(status, score, icon = null) {
    securityIndicator.className = `security-indicator ${status}`;
    if (icon) {
        securityIcon.textContent = icon;
    }
    securityScore.textContent = `Score: ${score}`;
}