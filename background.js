// Background service worker - minimal offline functionality
// SECURITY NOTE:
// This file must remain fully offline.
// Do not add fetch, XMLHttpRequest, or external URLs.

let currentSelection = null;

// Listen for selection updates from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'textSelected') {
    currentSelection = {
      text: request.text,
      url: request.url,
      title: request.title,
      timestamp: Date.now()
    };
  }
  
  if (request.action === 'getCurrentSelection') {
    sendResponse(currentSelection);
  }
  
  return true;
});

// Create context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'copyWithUrl',
    title: 'Copy text with source URL',
    contexts: ['selection']
  });
});

// Handle context menu click
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'copyWithUrl' && info.selectionText) {
    const formatted = formatTextWithUrl(info.selectionText, tab.url, tab.title || '');
    
    // Send formatted text to content script to copy (content script has clipboard access)
    chrome.tabs.sendMessage(tab.id, {
      action: 'copyToClipboard',
      formatted: formatted
    }).catch((error) => {
      console.error('Failed to send message to content script:', error);
    });
  }
});

// Format text with URL
function formatTextWithUrl(text, url, title) {
  return `${text}\n\nSource: ${title}\nURL: ${url}`;
}

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'copyWithUrl') {
    const formatted = formatTextWithUrl(request.text, request.url, request.title);
    sendResponse({ formatted: formatted });
    return true; // Keep channel open
  }
});
