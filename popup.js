// DOM Elements
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');
const questionText = document.getElementById('questionText');
const analyzeTextBtn = document.getElementById('analyzeText');
const dropZone = document.getElementById('dropZone');
const imageInput = document.getElementById('imageInput');
const selectImageBtn = document.getElementById('selectImageBtn');
const analyzeImageBtn = document.getElementById('analyzeImage');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const removeImageBtn = document.getElementById('removeImage');
const dropZoneContent = document.querySelector('.drop-zone-content');
const resultsSection = document.getElementById('resultsSection');
const answerText = document.getElementById('answerText');
const copyAnswerBtn = document.getElementById('copyAnswer');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('errorMessage');
const settingsBtn = document.getElementById('settingsBtn');
const openWindowBtn = document.getElementById('openWindowBtn');
const settingsPanel = document.getElementById('settingsPanel');
const apiKeyInput = document.getElementById('apiKey');
const saveSettingsBtn = document.getElementById('saveSettings');
const closeSettingsBtn = document.getElementById('closeSettings');

// Screenshot elements
const captureScreenshotBtn = document.getElementById('captureScreenshot');
const screenshotPreview = document.getElementById('screenshotPreview');
const screenshotImg = document.getElementById('screenshotImg');
const removeScreenshotBtn = document.getElementById('removeScreenshot');
const analyzeScreenshotBtn = document.getElementById('analyzeScreenshot');

// History elements
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

let currentImage = null;
let currentScreenshot = null;

// Open in new window functionality
if (openWindowBtn) {
  openWindowBtn.addEventListener('click', () => {
    chrome.windows.create({
      url: 'popup.html',
      type: 'popup',
      width: 500,
      height: 700
    });
  });
}

// Load saved API key
chrome.storage.local.get(['apiKey'], (result) => {
  if (result.apiKey) {
    apiKeyInput.value = result.apiKey;
  }
});

// Load history on startup
loadHistory();

// Settings
settingsBtn.addEventListener('click', () => {
  settingsPanel.classList.remove('hidden');
});

closeSettingsBtn.addEventListener('click', () => {
  settingsPanel.classList.add('hidden');
});

saveSettingsBtn.addEventListener('click', () => {
  const apiKey = apiKeyInput.value.trim();
  if (apiKey) {
    chrome.storage.local.set({ apiKey }, () => {
      showError('API key saved successfully!', 'success');
      setTimeout(() => {
        settingsPanel.classList.add('hidden');
        hideError();
      }, 1500);
    });
  } else {
    showError('Please enter a valid API key');
  }
});

// Tab switching
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    const tabName = tab.dataset.tab;
    
    tabs.forEach(t => t.classList.remove('active'));
    tabContents.forEach(tc => tc.classList.remove('active'));
    
    tab.classList.add('active');
    document.getElementById(`${tabName}Tab`).classList.add('active');
    
    hideError();
    hideResults();
  });
});

// Text input
analyzeTextBtn.addEventListener('click', async () => {
  const question = questionText.value.trim();
  if (!question) {
    showError('Please enter a question');
    return;
  }
  
  await analyzeQuestion(question);
});

// Image input - file selection
selectImageBtn.addEventListener('click', () => {
  imageInput.click();
});

imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (file) {
    handleImageFile(file);
  }
});

// Drag and drop
dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('dragover');
});

dropZone.addEventListener('dragleave', () => {
  dropZone.classList.remove('dragover');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('dragover');
  
  const file = e.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    handleImageFile(file);
  } else {
    showError('Please drop a valid image file');
  }
});

// Handle image file
function handleImageFile(file) {
  const reader = new FileReader();
  
  reader.onload = (e) => {
    currentImage = e.target.result;
    previewImg.src = currentImage;
    dropZoneContent.style.display = 'none';
    imagePreview.classList.remove('hidden');
    analyzeImageBtn.disabled = false;
  };
  
  reader.readAsDataURL(file);
}

// Remove image
removeImageBtn.addEventListener('click', () => {
  currentImage = null;
  previewImg.src = '';
  dropZoneContent.style.display = 'flex';
  imagePreview.classList.add('hidden');
  analyzeImageBtn.disabled = true;
  imageInput.value = '';
});

// Analyze image
analyzeImageBtn.addEventListener('click', async () => {
  if (!currentImage) {
    showError('Please select an image');
    return;
  }
  
  await analyzeQuestion(null, currentImage);
});

// Copy answer
copyAnswerBtn.addEventListener('click', () => {
  const answer = answerText.textContent;
  navigator.clipboard.writeText(answer).then(() => {
    const originalText = copyAnswerBtn.textContent;
    copyAnswerBtn.textContent = '✓';
    setTimeout(() => {
      copyAnswerBtn.textContent = originalText;
    }, 1500);
  });
});

// Screenshot functionality with area selection
captureScreenshotBtn.addEventListener('click', async () => {
  try {
    // Send message to background to initiate area selection
    const response = await chrome.runtime.sendMessage({ action: 'captureArea' });
    if (response.success) {
      let finalImage = response.dataUrl;
      
      // If we have crop coordinates, crop the image
      if (response.crop && response.crop.width > 0 && response.crop.height > 0) {
        finalImage = await cropImage(response.dataUrl, response.crop);
      }
      
      currentScreenshot = finalImage;
      screenshotImg.src = currentScreenshot;
      screenshotPreview.classList.remove('hidden');
      analyzeScreenshotBtn.disabled = false;
      
      // Save to history
      saveToHistory(currentScreenshot);
      showError('Screenshot captured!', 'success');
      setTimeout(() => hideError(), 2000);
    } else {
      showError('Failed to capture screenshot: ' + (response.error || 'Unknown error'));
    }
  } catch (error) {
    showError('Error capturing screenshot: ' + error.message);
  }
});

// Function to crop image based on coordinates
async function cropImage(dataUrl, coords) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Set canvas size to crop dimensions
      canvas.width = coords.width;
      canvas.height = coords.height;
      
      // Draw the cropped portion
      ctx.drawImage(
        img,
        coords.x, coords.y, coords.width, coords.height,  // Source rectangle
        0, 0, coords.width, coords.height                 // Destination rectangle
      );
      
      // Convert to data URL
      resolve(canvas.toDataURL('image/png'));
    };
    img.src = dataUrl;
  });
}

removeScreenshotBtn.addEventListener('click', () => {
  currentScreenshot = null;
  screenshotImg.src = '';
  screenshotPreview.classList.add('hidden');
  analyzeScreenshotBtn.disabled = true;
});

analyzeScreenshotBtn.addEventListener('click', async () => {
  if (!currentScreenshot) {
    showError('Please capture a screenshot first');
    return;
  }
  await analyzeQuestion(null, currentScreenshot);
});

// History functionality
clearHistoryBtn.addEventListener('click', async () => {
  if (confirm('Are you sure you want to clear all saved screenshots?')) {
    await chrome.storage.local.set({ screenshotHistory: [] });
    loadHistory();
    showError('History cleared!', 'success');
    setTimeout(() => hideError(), 2000);
  }
});

function saveToHistory(dataUrl) {
  chrome.storage.local.get(['screenshotHistory'], (result) => {
    const history = result.screenshotHistory || [];
    history.unshift({
      id: Date.now(),
      dataUrl: dataUrl,
      timestamp: new Date().toLocaleString()
    });
    
    // Keep only last 20 screenshots
    const trimmedHistory = history.slice(0, 20);
    chrome.storage.local.set({ screenshotHistory: trimmedHistory }, () => {
      loadHistory();
    });
  });
}

function loadHistory() {
  chrome.storage.local.get(['screenshotHistory'], (result) => {
    const history = result.screenshotHistory || [];
    
    if (history.length === 0) {
      historyList.innerHTML = '<p class="empty-message">No screenshots saved yet</p>';
      return;
    }
    
    historyList.innerHTML = '';
    history.forEach((item, index) => {
      const historyItem = document.createElement('div');
      historyItem.className = 'history-item';
      historyItem.innerHTML = `
        <img src="${item.dataUrl}" alt="Screenshot ${index + 1}">
        <div class="history-item-info">
          <span class="history-item-date">${item.timestamp}</span>
          <div class="history-item-actions">
            <button class="history-item-btn analyze-btn" data-id="${item.id}">Analyze</button>
            <button class="history-item-btn delete" data-id="${item.id}">Delete</button>
          </div>
        </div>
      `;
      
      // Analyze button
      historyItem.querySelector('.analyze-btn').addEventListener('click', async (e) => {
        e.stopPropagation();
        await analyzeQuestion(null, item.dataUrl);
      });
      
      // Delete button
      historyItem.querySelector('.delete').addEventListener('click', (e) => {
        e.stopPropagation();
        deleteHistoryItem(item.id);
      });
      
      historyList.appendChild(historyItem);
    });
  });
}

function deleteHistoryItem(id) {
  chrome.storage.local.get(['screenshotHistory'], (result) => {
    const history = result.screenshotHistory || [];
    const updatedHistory = history.filter(item => item.id !== id);
    chrome.storage.local.set({ screenshotHistory: updatedHistory }, () => {
      loadHistory();
    });
  });
}

// Main analysis function using Gemini API
async function analyzeQuestion(text = null, image = null) {
  // Check for API key
  const result = await chrome.storage.local.get(['apiKey']);
  if (!result.apiKey) {
    showError('Please configure your Gemini API key in settings');
    return;
  }
  
  showLoading();
  hideError();
  hideResults();
  
  try {
    let requestBody;
    
    if (image) {
      // Image-based question
      // Remove data URL prefix to get base64 data
      const base64Data = image.split(',')[1];
      
      // Detect mime type from data URL
      const mimeMatch = image.match(/^data:(image\/[a-z]+);base64,/);
      const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
      
      requestBody = {
        contents: [{
          parts: [
            { text: 'Answer this question from the image. Provide ONLY the direct answer, no explanations or additional text.' },
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Data
              }
            }
          ]
        }]
      };
    } else {
      // Text-based question
      requestBody = {
        contents: [{
          parts: [{
            text: `Answer this question: ${text}\n\nProvide ONLY the direct answer, no explanations or additional text.`
          }]
        }]
      };
    }
    
    // Use gemini-2.0-flash-exp (latest experimental model with best performance)
    // Using v1beta API which supports the latest models
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${result.apiKey}`;
    
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error Details:', {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
        apiKeyLength: result.apiKey ? result.apiKey.length : 0,
        apiKeyStart: result.apiKey ? result.apiKey.substring(0, 6) + '...' : 'none'
      });
      
      let errorMsg = errorData.error?.message || 'API request failed';
      
      // Provide helpful error messages
      if (response.status === 400 && errorMsg.includes('API key not valid')) {
        errorMsg = 'Invalid API key. Please check:\n' +
                   '1. Key starts with "AIza"\n' +
                   '2. No extra spaces\n' +
                   '3. API enabled at console.cloud.google.com\n' +
                   '4. Test key in test_api_key.html first';
      } else if (response.status === 403) {
        errorMsg = 'Permission denied. Enable Generative Language API at:\n' +
                   'console.cloud.google.com/apis/library/generativelanguage.googleapis.com';
      } else if (response.status === 429) {
        errorMsg = 'Quota exceeded. Free tier limit: 1,500 requests/day.\nWait 24h or upgrade.';
      }
      
      throw new Error(errorMsg);
    }
    
    const data = await response.json();
    
    if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
      throw new Error('No response generated. Please try again.');
    }
    
    const answer = data.candidates[0].content.parts[0].text.trim();
    
    showResults(answer);
  } catch (error) {
    console.error('Error:', error);
    showError(`Error: ${error.message}`);
  } finally {
    hideLoading();
  }
}

// UI Helper functions
function showLoading() {
  loading.classList.remove('hidden');
}

function hideLoading() {
  loading.classList.add('hidden');
}

function showResults(answer) {
  answerText.textContent = answer;
  resultsSection.classList.remove('hidden');
}

function hideResults() {
  resultsSection.classList.add('hidden');
}

function showError(message, type = 'error') {
  errorMessage.textContent = message;
  errorMessage.classList.remove('hidden');
  
  if (type === 'success') {
    errorMessage.style.background = '#d4edda';
    errorMessage.style.borderColor = '#28a745';
    errorMessage.style.color = '#155724';
  } else {
    errorMessage.style.background = '#fff3cd';
    errorMessage.style.borderColor = '#ffc107';
    errorMessage.style.color = '#856404';
  }
}

function hideError() {
  errorMessage.classList.add('hidden');
}
