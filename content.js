// Content script - runs on all web pages
// Detects text selection and handles copying with source URL
// SECURITY NOTE:
// This content script must remain offline-only.
// Do not add fetch/XHR or external communication.

let selectedText = '';
let selectedTextRange = null;

// Listen for text selection
document.addEventListener('mouseup', () => {
  const selection = window.getSelection();
  if (selection && selection.toString().trim().length > 0) {
    selectedText = selection.toString().trim();
    selectedTextRange = selection.getRangeAt(0);
    
    // Notify background script of selection
    chrome.runtime.sendMessage({
      action: 'textSelected',
      text: selectedText,
      url: window.location.href,
      title: document.title
    }).catch(() => {
      // Ignore errors if background script is not available
    });
  }
});

// Listen for messages from popup or background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSelectedText') {
    const selection = window.getSelection();
    const text = selection.toString().trim();
    
    sendResponse({
      text: text,
      url: window.location.href,
      title: document.title,
      hasSelection: text.length > 0
    });
  }
  
  if (request.action === 'copyToClipboard') {
    // Copy formatted text to clipboard
    navigator.clipboard.writeText(request.formatted)
      .then(() => {
        sendResponse({ success: true });
      })
      .catch((error) => {
        sendResponse({ success: false, error: error.message });
      });
    return true; // Keep channel open for async response
  }
  
  return true; // Keep channel open for async response
});
