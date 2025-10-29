// Background script for handling screenshot capture

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureScreenshot') {
    // Capture the visible tab (full screen)
    chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
      if (chrome.runtime.lastError) {
        sendResponse({ 
          success: false, 
          error: chrome.runtime.lastError.message 
        });
      } else {
        sendResponse({ 
          success: true, 
          dataUrl: dataUrl 
        });
      }
    });
    return true;
  }
  
  if (request.action === 'captureArea') {
    // Capture full screen first, then let content script handle selection
    chrome.tabs.query({ active: true, currentWindow: true }, async (tabs) => {
      if (!tabs[0]) {
        sendResponse({ success: false, error: 'No active tab found' });
        return;
      }
      
      try {
        // Inject selection overlay into the current tab
        await chrome.scripting.executeScript({
          target: { tabId: tabs[0].id },
          files: ['selection-overlay.js']
        });
        
        // Wait for user selection
        chrome.tabs.sendMessage(tabs[0].id, { action: 'startSelection' }, (response) => {
          if (chrome.runtime.lastError) {
            sendResponse({ 
              success: false, 
              error: 'Could not start selection. Try opening in a new window (🗗 button).' 
            });
            return;
          }
          
          if (response && response.coordinates) {
            // Capture the full screen
            chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
              if (chrome.runtime.lastError) {
                sendResponse({ 
                  success: false, 
                  error: chrome.runtime.lastError.message 
                });
              } else {
                // Send both the full screenshot and coordinates to crop
                sendResponse({ 
                  success: true, 
                  dataUrl: dataUrl,
                  crop: response.coordinates
                });
              }
            });
          } else {
            sendResponse({ success: false, error: 'Selection cancelled' });
          }
        });
      } catch (error) {
        sendResponse({ 
          success: false, 
          error: 'Cannot capture on this page. Try a regular webpage or use the 🗗 button to open in window.' 
        });
      }
    });
    return true;
  }
});

// Handle keyboard command to open in window
chrome.commands.onCommand.addListener((command) => {
  if (command === 'open-in-window') {
    chrome.windows.create({
      url: 'popup.html',
      type: 'popup',
      width: 500,
      height: 700
    });
  }
});
