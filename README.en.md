# CrossBrowser

CrossBrowser is a cross-platform browser application built on ElectronNET and ASP.NET Core. This project combines modern web technologies with desktop application development to provide core browser features such as multi-tab browsing, address bar navigation, and developer tools.

## Features

- **Multi-tab Management**: Supports creating, activating, and closing multiple tabs
- **Address Bar Navigation**: Integrated URL input field for quick navigation
- **Page Controls**: Forward, backward, refresh, and home navigation functions
- **Developer Tools**: Built-in developer tools for easy debugging
- **Cross-platform Support**: Based on ElectronNET, runs on Windows, Linux, macOS, and other platforms
- **System Integration**: Supports system tray, clipboard, notifications, and other system features

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript
- **Backend**: ASP.NET Core
- **Desktop Framework**: ElectronNET
- **Communication Protocol**: Socket.IO

## Project Structure

```
CrossBrowser/
├── CrossBrowser/                 # Main project source code
│   ├── Program.cs               # Entry point
│   ├── wwwroot/                 # Static resources
│   │   ├── css/browser.css      # Browser styles
│   │   ├── index.html           # Main page
│   │   └── js/browser.js        # Browser logic
│   └── Properties/              # Project configuration
├── publish_linux/               # Linux release version
│   ├── api/                     # Electron API wrappers
│   ├── ElectronHostHook/        # Electron host hook
│   ├── main.js                  # Electron main process
│   └── package.json             # Package configuration
└── LICENSE                      # License file
```

## System Requirements

- .NET 8.0 or higher
- Node.js 18.x or higher
- ElectronNET CLI tool

## Installation Guide

### 1. Install Dependencies

```bash
# Install ElectronNET CLI tool
dotnet tool install ElectronNET.CLI -g
```

### 2. Run the Project

```bash
# Navigate to the project directory
cd CrossBrowser

# Start in development mode
electronize start
```

### 3. Build Release Versions

```bash
# Windows version
electronize build /target win

# Linux version
electronize build /target linux

# macOS version
electronize build /target osx
```

## Usage Instructions

### Basic Operations

1. **New Tab**: Click the New button in the toolbar or use the keyboard shortcut
2. **Switch Tabs**: Click on the desired tab to switch
3. **Close Tab**: Click the close button on the tab
4. **Navigate**: Enter a URL in the address bar and press Enter or click the Go button

### Keyboard Shortcuts

- `Ctrl+T`: New tab
- `Ctrl+W`: Close current tab
- `Ctrl+R`: Refresh page
- `F12`: Open developer tools

## API Documentation

The project provides comprehensive Electron API wrappers located in the `publish_linux/api/` directory:

| Module | Function |
|--------|----------|
| `app.js` | Application lifecycle management |
| `browserWindows.js` | Browser window management |
| `browserView.js` | Browser view management |
| `clipboard.js` | Clipboard operations |
| `dialog.js` | Dialog interactions |
| `notification.js` | System notifications |
| `tray.js` | System tray |
| `menu.js` | Menu management |

## License

This project is open-sourced under the MIT License.

## Contribution Guidelines

Issues and Pull Requests are welcome to help improve the project.

## Contact

The project is hosted on [Gitee](https://gitee.com/dingshuanglei/CrossBrowser). Please submit issues on the project page if you have any questions.