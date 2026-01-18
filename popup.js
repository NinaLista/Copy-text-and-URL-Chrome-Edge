// Popup script - UI for the extension

const copyButton = document.getElementById('copyButton');
const statusDiv = document.getElementById('status');

// Get active tab and check for selection
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  
  // Ask content script for current selection
  chrome.tabs.sendMessage(tab.id, { action: 'getSelectedText' }, (response) => {
    if (chrome.runtime.lastError) {
      showStatus('Cannot access this page. Try refreshing.', 'error');
      copyButton.disabled = true;
      return;
    }
    
    if (response && response.hasSelection) {
      copyButton.textContent = `Copy "${response.text.substring(0, 30)}${response.text.length > 30 ? '...' : ''}" with URL`;
      copyButton.onclick = () => {
        copyTextWithUrl(response.text, response.url, response.title);
      };
    } else {
      copyButton.textContent = 'No text selected';
      copyButton.disabled = true;
    }
  });
});

// Copy text with URL
async function copyTextWithUrl(text, url, title) {
  // Get formatted text from background
  chrome.runtime.sendMessage({
    action: 'copyWithUrl',
    text: text,
    url: url,
    title: title
  }, async (response) => {
    if (response && response.formatted) {
      try {
        // Copy to clipboard in popup (where navigator.clipboard works)
        await navigator.clipboard.writeText(response.formatted);
        showStatus('✓ Copied to clipboard', 'success');
        setTimeout(() => {
          statusDiv.className = 'status';
        }, 2000);
      } catch (error) {
        showStatus('Error copying to clipboard', 'error');
      }
    } else {
      showStatus('Error formatting text', 'error');
    }
  });
}

// Show status message
function showStatus(message, type) {
  statusDiv.textContent = message;
  statusDiv.className = `status ${type}`;
}
