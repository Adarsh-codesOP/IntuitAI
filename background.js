// Background script for handling screenshot capture

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'captureScreenshot') {
    // Capture the visible tab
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
    
    // Return true to indicate we'll send response asynchronously
    return true;
  }
});
