// URL Security Checker Module

// Blacklist of dangerous domains
const BLACKLIST = [
    'malicious-site.com',
    'phishing-example.net',
    'dangerous-domain.org',
    'fake-bank-login.ru',
    'suspicious-site.cn'
];

// Phishing keywords to detect
const PHISHING_KEYWORDS = [
    'login',
    'verify',
    'account',
    'bank',
    'password',
    'secure',
    'update',
    'confirm',
    'paypal',
    'amazon',
    'facebook',
    'google'
];

/**
 * Check if a URL is safe to load
 * @param {string} url - The URL to check
 * @returns {boolean} - True if safe, false if blocked
 */
function isURLSafe(url) {
    try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.toLowerCase();

        // Check against blacklist
        if (BLACKLIST.some(blocked => domain.includes(blocked))) {
            return false;
        }

        // Check for suspicious patterns
        if (hasSuspiciousPatterns(url)) {
            return false;
        }

        return true;
    } catch (error) {
        // Invalid URL
        return false;
    }
}

/**
 * Calculate security score for a URL (0-100)
 * @param {string} url - The URL to score
 * @returns {number} - Security score
 */
function getSecurityScore(url) {
    let score = 100;

    try {
        const urlObj = new URL(url);
        const domain = urlObj.hostname.toLowerCase();
        const path = urlObj.pathname.toLowerCase();

        // Deduct for HTTP (not HTTPS)
        if (urlObj.protocol !== 'https:') {
            score -= 30;
        }

        // Deduct for blacklisted domains
        if (BLACKLIST.some(blocked => domain.includes(blocked))) {
            score -= 50;
        }

        // Deduct for suspicious keywords
        const urlString = url.toLowerCase();
        const keywordMatches = PHISHING_KEYWORDS.filter(keyword =>
            urlString.includes(keyword)
        ).length;
        score -= keywordMatches * 5;

        // Deduct for long subdomains (potential typosquatting)
        const subdomainCount = domain.split('.').length - 2; // Subtract TLD and main domain
        if (subdomainCount > 2) {
            score -= 10;
        }

        // Deduct for suspicious characters in domain
        if (/[^a-z0-9.-]/.test(domain)) {
            score -= 15;
        }

        // Ensure score doesn't go below 0
        return Math.max(0, score);
    } catch (error) {
        return 0; // Invalid URL gets 0
    }
}

/**
 * Check for suspicious patterns in URL
 * @param {string} url - The URL to check
 * @returns {boolean} - True if suspicious patterns found
 */
function hasSuspiciousPatterns(url) {
    const suspiciousPatterns = [
        // IP addresses instead of domains
        /\b\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}\b/,
        // Excessive use of special characters
        /[-_.]{3,}/,
        // Common phishing TLDs
        /\.(ru|cn|tk|ml|ga|cf|top|xyz|club|online|site|work|icu)$/i
    ];

    return suspiciousPatterns.some(pattern => pattern.test(url));
}

module.exports = {
    isURLSafe,
    getSecurityScore,
    BLACKLIST,
    PHISHING_KEYWORDS
};