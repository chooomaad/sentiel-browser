# Sentinel Browser

A secure web browser built with Electron.js that provides enhanced security features including URL blocking, suspicious behavior detection, and security scoring.

## Features

- **Secure Navigation**: Input field for URL with security checks
- **URL Blacklist**: Blocks access to dangerous domains
- **Security Scoring**: Displays a security score (0-100) for loaded websites
- **Visual Indicators**: Color-coded safety status (🟢 Safe, 🟡 Medium, 🔴 Dangerous)
- **Phishing Detection**: Basic detection of suspicious keywords in URLs
- **Clean UI**: Modern dark theme with responsive design
- **Logging System**: Tracks security events and user actions

## Technologies Used

- **Electron.js**: Cross-platform desktop app framework
- **HTML/CSS/JavaScript**: Frontend interface
- **Node.js**: Backend runtime

## Installation

1. Clone or download the project files
2. Navigate to the project directory:
   ```bash
   cd secure-browser
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
   Note: If you encounter issues with Electron installation on Windows, try:
   ```bash
   npm install electron --save-dev
   ```
   or install Electron globally:
   ```bash
   npm install -g electron
   ```
4. Start the application:
   ```bash
   npm start
   ```

## Troubleshooting

- If Electron fails to install, ensure you have Node.js v14+ installed
- On Windows, you may need to run the command prompt as Administrator
- If the app doesn't start, check the console for error messages

## Project Structure

```
secure-browser/
├── main.js              # Main Electron process
├── preload.js           # Preload script for security
├── package.json         # Project dependencies and scripts
├── .gitignore           # Git ignore rules
├── README.md            # Project documentation
└── src/
    ├── renderer/
    │   ├── index.html   # Main UI layout
    │   ├── styles.css   # Styling
    │   └── renderer.js  # Frontend logic
    ├── security/
    │   ├── urlChecker.js    # URL safety checking
    │   └── scriptAnalyzer.js # Script analysis (future use)
    └── utils/
        └── logger.js    # Logging utility
```

## Security Features

- **Context Isolation**: Enabled to prevent script injection
- **No Node Integration**: Prevents direct Node.js access from renderer
- **URL Validation**: Checks URLs against a blacklist before loading
- **Phishing Keywords**: Detects common phishing indicators
- **Security Scoring**: Algorithm-based risk assessment

## Development

To modify the application:

1. Edit files in the `src/` directory
2. Restart the app after changes
3. Use DevTools (F12) for debugging in development mode

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License