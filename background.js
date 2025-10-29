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
    handleAreaCapture(sendResponse, request.tabId);
    return true; // Keep message channel open
  }
});

// Separate async function to handle area capture
async function handleAreaCapture(sendResponse, specifiedTabId = null) {
  try {
    let tabId;
    
    if (specifiedTabId) {
      // Use the specified tab
      tabId = specifiedTabId;
    } else {
      // Find active tab
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs[0]) {
        sendResponse({ success: false, error: 'No active tab found' });
        return;
      }
      tabId = tabs[0].id;
    }
    
    // Inject selection overlay into the current tab
    try {
      await chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['selection-overlay.js']
      });
    } catch (error) {
      console.error('Script injection error:', error);
      sendResponse({ 
        success: false, 
        error: 'Cannot capture on this page. Try a regular webpage or use the 🗗 button to open in window.' 
      });
      return;
    }
    
    // Send message to start selection and wait for response
    chrome.tabs.sendMessage(tabId, { action: 'startSelection' }, async (response) => {
      if (chrome.runtime.lastError) {
        console.error('Message error:', chrome.runtime.lastError);
        sendResponse({ 
          success: false, 
          error: 'Could not start selection. Try opening in a new window (🗗 button).' 
        });
        return;
      }
      
      if (response && response.coordinates) {
        // IMPORTANT: Wait a bit for overlay to be removed before capturing
        await new Promise(resolve => setTimeout(resolve, 100));
        
        // Capture the full screen AFTER overlay is removed
        chrome.tabs.captureVisibleTab(null, { format: 'png' }, (dataUrl) => {
          if (chrome.runtime.lastError) {
            console.error('Capture error:', chrome.runtime.lastError);
            sendResponse({ 
              success: false, 
              error: chrome.runtime.lastError.message 
            });
          } else {
            console.log('Screenshot captured successfully');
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
    console.error('Area capture error:', error);
    sendResponse({ 
      success: false, 
      error: 'Error: ' + error.message 
    });
  }
}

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
