# Offline Highlight Tool

A local, offline browser extension that lets you select text on webpages, copy it with the source URL to your clipboard.

## Features

- **Select text** on any webpage
- **Copy with source URL** automatically appended
- **Context menu integration** - right-click on selected text
- **Popup interface** (alternative method)
- **100% offline** - no network access required
- **No operating system permissions** (only standard browser extension permissions)

## Safety Features

✅ Runs entirely in the browser  
✅ No backend server  
✅ No network access  
✅ No permissions outside standard browser extension APIs  
✅ No authentication required  
✅ No encryption needed  
✅ No secrets to manage  
✅ Standard browser extension only  

## Installation

1. Clone or download this repository
2. Open Chrome/Edge: `chrome://extensions/` (or `edge://extensions/` for Edge)
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the folder containing this extension

## Usage

### Method 1: Context Menu
1. Select text on any webpage
2. Right-click on the selection
3. Choose "Copy text with source URL"
4. Text is copied to the clipboard with the source URL appended (ready to paste where you need it)

### Method 2: Extension Popup (Alternative)
1. Select text on a webpage
2. Click the extension icon
3. Click "Copy Selected Text with URL"

## File Structure

```
offline-highlight-tool/
├── manifest.json      # Extension manifest (Manifest V3)
├── content.js         # Content script (runs on web pages)
├── background.js      # Background service worker
├── popup.html         # Extension popup UI
├── popup.js           # Popup script
└── README.md          # This file
```

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Clipboard**: Uses Clipboard API - text is copied to your clipboard, ready to paste
- **Clipboard API**: Uses `navigator.clipboard.writeText`
- **Permissions**: `contextMenus`, `activeTab` (clipboard access via standard browser APIs)

## Privacy

- All data stays on your device
- No data is sent to any server
- No analytics or tracking
- No external dependencies
- Works completely offline

## Browser Compatibility

- Chrome 88+ (Manifest V3 support)
- Edge 88+ (Chromium-based)
- Other Chromium-based browsers with Manifest V3 support

## Limitations

- Requires text selection (doesn't work on images)

## Customization

Edit `background.js` to change:
- Text format (how text and URL are combined)

## License

MIT License - feel free to use and modify as needed.


