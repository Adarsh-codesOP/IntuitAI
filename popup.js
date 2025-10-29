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

// Auto-Solve elements
const autoSolveBtn = document.getElementById('autoSolveBtn');
const autosolveProgress = document.getElementById('autosolveProgress');
const progressText = document.getElementById('progressText');
const progressCount = document.getElementById('progressCount');
const progressFill = document.getElementById('progressFill');
const autosolveResults = document.getElementById('autosolveResults');
const answersList = document.getElementById('answersList');
const copyAllAnswersBtn = document.getElementById('copyAllAnswers');

// Paste image elements
const pasteArea = document.getElementById('pasteArea');
const pasteImg = document.getElementById('pasteImg');
const pastePreview = document.getElementById('pastePreview');
const removePasteBtn = document.getElementById('removePaste');
const analyzePasteBtn = document.getElementById('analyzePaste');

// Detect images elements
const detectImagesBtn = document.getElementById('detectImages');
const detectedImages = document.getElementById('detectedImages');
const detectedList = document.getElementById('detectedList');

// History elements
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

let currentImage = null;
let currentPasteImage = null;
let selectedDetectedImage = null;
let answerCache = {}; // Cache for answers to avoid duplicate API calls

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

// Auto-Solve functionality - Find and answer all questions on page
if (autoSolveBtn) {
  autoSolveBtn.addEventListener('click', async () => {
    try {
      console.log('Auto-solve button clicked');
      hideError();
      
      // Check for API key
      const storage = await chrome.storage.local.get(['apiKey']);
      if (!storage.apiKey) {
        showError('Please configure your Gemini API key in settings first');
        return;
      }
      
      // Get active tab
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs[0]) {
        showError('No active tab found');
        return;
      }
      
      const tabId = tabs[0].id;
      
      // Show progress
      autosolveProgress.classList.remove('hidden');
      autosolveResults.classList.add('hidden');
      progressText.textContent = 'Analyzing page...';
      progressCount.textContent = '0/0';
      progressFill.style.width = '0%';
      
      // Inject script to extract questions from page
      const results = await chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: () => {
          const questions = [];
          
          // Try to find Google Forms questions
          const formQuestions = document.querySelectorAll('[role="listitem"], .freebirdFormviewerComponentsQuestionBaseRoot');
          
          if (formQuestions.length > 0) {
            // Google Forms detected
            formQuestions.forEach((item, index) => {
              const questionText = item.querySelector('[role="heading"], .freebirdFormviewerComponentsQuestionBaseTitle')?.textContent?.trim();
              
              if (questionText) {
                // Check if there's an image
                const img = item.querySelector('img');
                const imageUrl = img?.src;
                
                questions.push({
                  text: questionText,
                  imageUrl: imageUrl || null,
                  index: index + 1
                });
              }
            });
          } else {
            // Generic question detection
            // Look for common question patterns
            const textElements = document.querySelectorAll('p, div, h1, h2, h3, h4, h5, h6, li, label');
            const questionPatterns = /\?|what|how|why|when|where|who|which|solve|calculate|find|determine|choose|select/i;
            
            textElements.forEach((el, index) => {
              const text = el.textContent.trim();
              if (text.length > 10 && text.length < 500 && questionPatterns.test(text)) {
                // Check for nearby image
                const nearbyImg = el.querySelector('img') || el.parentElement?.querySelector('img');
                
                questions.push({
                  text: text,
                  imageUrl: nearbyImg?.src || null,
                  index: questions.length + 1
                });
              }
            });
          }
          
          return questions;
        }
      });
      
      const questions = results[0].result;
      console.log('Found questions:', questions.length);
      
      if (questions.length === 0) {
        progressText.textContent = 'No questions found on this page';
        showError('No questions detected. Make sure you\'re on a quiz/form page.');
        setTimeout(() => {
          autosolveProgress.classList.add('hidden');
        }, 2000);
        return;
      }
      
      progressText.textContent = `Found ${questions.length} questions. Select which to answer.`;
      progressCount.textContent = `${questions.length} found`;
      progressFill.style.width = '100%';
      
      // Store questions for later answering
      window.currentQuestions = questions;
      
      // Display questions for selection (not answered yet)
      const questionItems = questions.map(q => ({
        question: q.text,
        answer: null, // Not answered yet
        index: q.index,
        imageUrl: q.imageUrl,
        selected: true // Selected by default
      }));
      
      displayAutoSolveResults(questionItems);
      autosolveProgress.classList.add('hidden');
      autosolveResults.classList.remove('hidden');
      
      showError(`✅ Found ${questions.length} questions! Select which to answer, then click "Answer Selected".`, 'success');
      setTimeout(() => hideError(), 4000);
      
    } catch (error) {
      console.error('Auto-solve error:', error);
      showError('Error: ' + error.message);
      autosolveProgress.classList.add('hidden');
    }
  });
}

// Helper function to analyze question without showing UI
async function analyzeQuestionSilent(text = null, image = null) {
  // Create cache key
  const cacheKey = JSON.stringify({ text, imageHash: image ? image.substring(0, 100) : null });
  
  // Check cache first
  if (answerCache[cacheKey]) {
    console.log('Using cached answer for:', text?.substring(0, 50));
    return answerCache[cacheKey];
  }
  
  const storage = await chrome.storage.local.get(['apiKey']);
  if (!storage.apiKey) {
    throw new Error('API key not configured');
  }
  
  let requestBody;
  
  if (image) {
    const base64Data = image.split(',')[1];
    const mimeMatch = image.match(/^data:(image\/[a-z]+);base64,/);
    const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
    
    requestBody = {
      contents: [{
        parts: [
          { text: text ? `Answer this question: ${text}\n\nProvide ONLY the direct answer, no explanations.` : 'Answer this question from the image. Provide ONLY the direct answer, no explanations.' },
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
    requestBody = {
      contents: [{
        parts: [{
          text: `Answer this question: ${text}\n\nProvide ONLY the direct answer, no explanations or additional text.`
        }]
      }]
    };
  }
  
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${storage.apiKey}`;
  
  console.log('API Request for:', text?.substring(0, 50));
  
  const response = await fetch(apiUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(requestBody)
  });
  
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error?.message || 'API request failed');
  }
  
  const data = await response.json();
  
  if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
    throw new Error('No response generated');
  }
  
  const answer = data.candidates[0].content.parts[0].text.trim();
  
  // Cache the answer
  answerCache[cacheKey] = answer;
  
  return answer;
}

// Display auto-solve results
function displayAutoSolveResults(answers) {
  answersList.innerHTML = '';
  
  // Add "Answer Selected" button if there are unanswered questions
  const hasUnanswered = answers.some(item => item.answer === null);
  if (hasUnanswered) {
    const actionBar = document.createElement('div');
    actionBar.className = 'answer-action-bar';
    actionBar.innerHTML = `
      <div class="action-bar-left">
        <button id="answerSelectedBtn" class="primary-btn">⚡ Answer Selected Questions</button>
        <span id="selectedCount" class="selected-count">${answers.filter(a => a.selected).length} selected</span>
      </div>
      <button id="selectAllBtn" class="secondary-btn">☑️ Select All</button>
    `;
    answersList.appendChild(actionBar);
    
    // Answer selected button
    setTimeout(() => {
      document.getElementById('answerSelectedBtn')?.addEventListener('click', answerSelectedQuestions);
      document.getElementById('selectAllBtn')?.addEventListener('click', () => {
        const checkboxes = document.querySelectorAll('.question-checkbox');
        const allChecked = Array.from(checkboxes).every(cb => cb.checked);
        checkboxes.forEach(cb => cb.checked = !allChecked);
        updateSelectedCount();
        document.getElementById('selectAllBtn').textContent = allChecked ? '☑️ Select All' : '☐ Deselect All';
      });
    }, 100);
  }
  
  answers.forEach((item) => {
    const answerItem = document.createElement('div');
    answerItem.className = 'answer-item' + (item.answer ? ' answered' : ' unanswered');
    answerItem.dataset.index = item.index;
    
    if (item.answer === null) {
      // Unanswered question card
      answerItem.innerHTML = `
        <div class="answer-item-header">
          <div class="header-left">
            <input type="checkbox" class="question-checkbox" data-index="${item.index}" ${item.selected ? 'checked' : ''}>
            <span class="answer-item-number">Q${item.index}</span>
          </div>
        </div>
        <div class="answer-question">${escapeHtml(item.question)}</div>
        <div class="answer-pending">
          <span class="pending-icon">⏳</span>
          <span>Select and click "Answer Selected" to get answer</span>
        </div>
      `;
      
      // Checkbox change handler
      const cb = answerItem.querySelector('.question-checkbox');
      if (cb) {
        cb.addEventListener('change', updateSelectedCount);
      }
    } else {
      // Answered question card
      answerItem.innerHTML = `
        <div class="answer-item-header">
          <div class="header-left">
            <span class="answer-item-number answered-badge">Q${item.index}</span>
            <span class="answer-status">✅ Answered</span>
          </div>
          <button class="answer-item-copy" data-answer="${escapeHtml(item.answer)}" title="Copy answer">
            <span class="copy-icon">📋</span> Copy
          </button>
        </div>
        <div class="answer-question">${escapeHtml(item.question)}</div>
        <div class="answer-text">
          <div class="answer-label">Answer:</div>
          <div class="answer-value">${escapeHtml(item.answer)}</div>
        </div>
      `;
      
      // Copy individual answer
      const copyBtn = answerItem.querySelector('.answer-item-copy');
      if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
          const answer = e.target.closest('button').dataset.answer;
          navigator.clipboard.writeText(answer).then(() => {
            const icon = e.target.closest('button').querySelector('.copy-icon');
            const originalText = e.target.closest('button').innerHTML;
            e.target.closest('button').innerHTML = '<span class="copy-icon">✓</span> Copied!';
            setTimeout(() => {
              e.target.closest('button').innerHTML = originalText;
            }, 1500);
          });
        });
      }
      
      // Save to history
      saveQuestionToHistory(item.question, item.answer, item.imageUrl);
    }
    
    answersList.appendChild(answerItem);
  });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Update selected count
function updateSelectedCount() {
  const selectedCount = document.querySelectorAll('.question-checkbox:checked').length;
  const countEl = document.getElementById('selectedCount');
  if (countEl) {
    countEl.textContent = `${selectedCount} selected`;
  }
}

// Answer selected questions
async function answerSelectedQuestions() {
  const checkboxes = document.querySelectorAll('.question-checkbox:checked');
  if (checkboxes.length === 0) {
    showError('Please select at least one question to answer');
    return;
  }
  
  const selectedIndices = Array.from(checkboxes).map(cb => parseInt(cb.dataset.index));
  const selectedQuestions = window.currentQuestions.filter(q => selectedIndices.includes(q.index));
  
  console.log('Answering ONLY selected questions:', selectedQuestions.length);
  console.log('Selected indices:', selectedIndices);
  console.log('API calls will be made ONLY for these questions');
  
  // Show progress
  autosolveProgress.classList.remove('hidden');
  progressText.textContent = `Answering ${selectedQuestions.length} selected question${selectedQuestions.length > 1 ? 's' : ''}...`;
  progressCount.textContent = `0/${selectedQuestions.length}`;
  progressFill.style.width = '0%';
  
  const answers = [];
  let apiCallCount = 0;
  
  for (let i = 0; i < selectedQuestions.length; i++) {
    const q = selectedQuestions[i];
    progressCount.textContent = `${i + 1}/${selectedQuestions.length}`;
    progressFill.style.width = `${((i + 1) / selectedQuestions.length) * 100}%`;
    
    try {
      let answer;
      apiCallCount++; // Count API calls
      console.log(`API Call #${apiCallCount} for Q${q.index}: ${q.text.substring(0, 50)}...`);
      
      if (q.imageUrl) {
        // Question has image - fetch and analyze
        try {
          const response = await fetch(q.imageUrl);
          const blob = await response.blob();
          const reader = new FileReader();
          
          const imageData = await new Promise((resolve) => {
            reader.onload = (e) => resolve(e.target.result);
            reader.readAsDataURL(blob);
          });
          
          // Analyze with both text and image
          answer = await analyzeQuestionSilent(q.text, imageData);
        } catch (imgError) {
          console.error('Image load error:', imgError);
          // Fallback to text-only
          answer = await analyzeQuestionSilent(q.text, null);
        }
      } else {
        // Text-only question
        answer = await analyzeQuestionSilent(q.text, null);
      }
      
      answers.push({
        question: q.text,
        answer: answer,
        index: q.index,
        imageUrl: q.imageUrl
      });
      
    } catch (error) {
      console.error(`Error answering question ${i + 1}:`, error);
      answers.push({
        question: q.text,
        answer: 'Error: ' + error.message,
        index: q.index,
        imageUrl: q.imageUrl
      });
    }
  }
  
  console.log(`Total API calls made: ${apiCallCount}`);
  console.log(`Questions NOT sent to API: ${window.currentQuestions.length - selectedQuestions.length}`);
  
  // Display results
  displayAutoSolveResults(answers);
  autosolveProgress.classList.add('hidden');
  
  showError(`✅ Answered ${answers.length} question${answers.length > 1 ? 's' : ''} using ${apiCallCount} API call${apiCallCount > 1 ? 's' : ''}!`, 'success');
  setTimeout(() => hideError(), 3000);
}

// Copy all answers
if (copyAllAnswersBtn) {
  copyAllAnswersBtn.addEventListener('click', () => {
    const allAnswers = [];
    document.querySelectorAll('.answer-item').forEach((item, index) => {
      const question = item.querySelector('.answer-question').textContent;
      const answer = item.querySelector('.answer-text').textContent;
      allAnswers.push(`Q${index + 1}: ${question}\nAnswer: ${answer}\n`);
    });
    
    navigator.clipboard.writeText(allAnswers.join('\n')).then(() => {
      const originalText = copyAllAnswersBtn.textContent;
      copyAllAnswersBtn.textContent = '✓ Copied All';
      setTimeout(() => {
        copyAllAnswersBtn.textContent = originalText;
      }, 2000);
    });
  });
}

// Paste image functionality
if (pasteArea) {
  // Focus handler
  pasteArea.addEventListener('focus', () => {
    const placeholder = pasteArea.querySelector('.paste-placeholder');
    if (placeholder) placeholder.style.display = 'none';
  });
  
  pasteArea.addEventListener('blur', () => {
    const placeholder = pasteArea.querySelector('.paste-placeholder');
    if (placeholder && !currentPasteImage) placeholder.style.display = 'block';
  });
  
  // Paste handler
  pasteArea.addEventListener('paste', async (e) => {
    e.preventDefault();
    console.log('Paste event detected');
    
    const items = e.clipboardData.items;
    console.log('Clipboard items:', items.length);
    
    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      console.log('Item type:', item.type);
      
      if (item.type.indexOf('image') !== -1) {
        const blob = item.getAsFile();
        const reader = new FileReader();
        
        reader.onload = (event) => {
          currentPasteImage = event.target.result;
          pasteImg.src = currentPasteImage;
          pastePreview.classList.remove('hidden');
          pasteArea.style.display = 'none';
          analyzePasteBtn.disabled = false;
          showError('✅ Image pasted successfully!', 'success');
          setTimeout(() => hideError(), 2000);
        };
        
        reader.readAsDataURL(blob);
        break;
      }
    }
  });
}

if (removePasteBtn) {
  removePasteBtn.addEventListener('click', () => {
    currentPasteImage = null;
    pasteImg.src = '';
    pastePreview.classList.add('hidden');
    pasteArea.style.display = 'block';
    analyzePasteBtn.disabled = true;
    const placeholder = pasteArea.querySelector('.paste-placeholder');
    if (placeholder) placeholder.style.display = 'block';
  });
}

if (analyzePasteBtn) {
  analyzePasteBtn.addEventListener('click', async () => {
    if (!currentPasteImage) {
      showError('Please paste an image first');
      return;
    }
    await analyzeQuestion(null, currentPasteImage);
  });
}

// Auto-detect images functionality
if (detectImagesBtn) {
  detectImagesBtn.addEventListener('click', async () => {
    try {
      console.log('Detecting images on page...');
      hideError();
      
      // Get active tab
      const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tabs[0]) {
        showError('No active tab found');
        return;
      }
      
      const tabId = tabs[0].id;
      
      // Inject script to find images
      const results = await chrome.scripting.executeScript({
        target: { tabId: tabId },
        func: () => {
          const images = [];
          const imgElements = document.querySelectorAll('img');
          
          imgElements.forEach((img, index) => {
            // Filter out tiny images (icons, etc)
            if (img.naturalWidth > 50 && img.naturalHeight > 50) {
              images.push({
                src: img.src,
                alt: img.alt || `Image ${index + 1}`,
                width: img.naturalWidth,
                height: img.naturalHeight
              });
            }
          });
          
          return images;
        }
      });
      
      const images = results[0].result;
      console.log('Found images:', images.length);
      
      if (images.length === 0) {
        detectedList.innerHTML = '<p class="empty-message">No images found on this page</p>';
        detectedImages.classList.remove('hidden');
        return;
      }
      
      // Display detected images
      detectedList.innerHTML = '';
      images.forEach((img, index) => {
        const card = document.createElement('div');
        card.className = 'detected-card';
        card.innerHTML = `
          <img src="${img.src}" alt="${img.alt}" crossorigin="anonymous">
          <div class="detected-card-actions">
            <button class="detected-card-btn" data-index="${index}" title="Analyze">⚡</button>
          </div>
          <div class="detected-card-info">${img.width} × ${img.height}</div>
        `;
        
        // Click to analyze
        card.querySelector('.detected-card-btn').addEventListener('click', async (e) => {
          e.stopPropagation();
          
          // Convert image to base64
          try {
            const response = await fetch(img.src);
            const blob = await response.blob();
            const reader = new FileReader();
            
            reader.onload = async (event) => {
              await analyzeQuestion(null, event.target.result);
            };
            
            reader.readAsDataURL(blob);
          } catch (error) {
            console.error('Error loading image:', error);
            showError('Could not load image. It may be from a different domain.');
          }
        });
        
        detectedList.appendChild(card);
      });
      
      detectedImages.classList.remove('hidden');
      showError(`✅ Found ${images.length} images!`, 'success');
      setTimeout(() => hideError(), 2000);
      
    } catch (error) {
      console.error('Error detecting images:', error);
      showError('Error detecting images: ' + error.message);
    }
  });
}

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
      timestamp: new Date().toLocaleString(),
      type: 'image'
    });
    
    // Keep only last 20 screenshots
    const trimmedHistory = history.slice(0, 20);
    chrome.storage.local.set({ screenshotHistory: trimmedHistory }, () => {
      loadHistory();
    });
  });
}

// Save Q&A to history
function saveQuestionToHistory(question, answer, imageUrl = null) {
  chrome.storage.local.get(['qaHistory'], (result) => {
    const history = result.qaHistory || [];
    
    // Check if already exists (avoid duplicates)
    const exists = history.some(item => 
      item.question === question && item.answer === answer
    );
    
    if (!exists) {
      history.unshift({
        id: Date.now(),
        question: question,
        answer: answer,
        imageUrl: imageUrl,
        timestamp: new Date().toLocaleString(),
        type: imageUrl ? 'image-question' : 'text-question'
      });
      
      // Keep only last 50 Q&A pairs
      const trimmedHistory = history.slice(0, 50);
      chrome.storage.local.set({ qaHistory: trimmedHistory }, () => {
        loadHistory();
      });
    }
  });
}

function loadHistory() {
  Promise.all([
    chrome.storage.local.get(['screenshotHistory']),
    chrome.storage.local.get(['qaHistory'])
  ]).then(([screenshotResult, qaResult]) => {
    const screenshots = screenshotResult.screenshotHistory || [];
    const qaItems = qaResult.qaHistory || [];
    
    // Combine and sort by timestamp
    const allHistory = [
      ...screenshots.map(item => ({ ...item, category: 'screenshot' })),
      ...qaItems.map(item => ({ ...item, category: 'qa' }))
    ].sort((a, b) => b.id - a.id);
    
    if (allHistory.length === 0) {
      historyList.innerHTML = '<p class="empty-message">No history yet<br><span style="font-size: 12px; color: var(--text-muted);">Answered questions and screenshots will appear here</span></p>';
      return;
    }
    
    historyList.innerHTML = '';
    allHistory.forEach((item, index) => {
      const historyItem = document.createElement('div');
      historyItem.className = `history-item ${item.category}`;
      
      if (item.category === 'screenshot') {
        historyItem.innerHTML = `
          <img src="${item.dataUrl}" alt="Screenshot ${index + 1}">
          <div class="history-item-info">
            <span class="history-item-type">📸 Screenshot</span>
            <span class="history-item-date">${item.timestamp}</span>
            <div class="history-item-actions">
              <button class="history-item-btn analyze-btn" data-id="${item.id}" data-type="screenshot">Analyze</button>
              <button class="history-item-btn delete" data-id="${item.id}" data-type="screenshot">Delete</button>
            </div>
          </div>
        `;
      } else {
        historyItem.innerHTML = `
          <div class="qa-history-content">
            <div class="qa-type-badge">${item.type === 'image-question' ? '🖼️ Image Q' : '📝 Text Q'}</div>
            <div class="qa-question">
              <strong>Q:</strong> ${escapeHtml(item.question)}
            </div>
            <div class="qa-answer">
              <strong>A:</strong> ${escapeHtml(item.answer)}
            </div>
            <div class="history-item-info">
              <span class="history-item-date">${item.timestamp}</span>
              <div class="history-item-actions">
                <button class="history-item-btn copy-btn" data-answer="${escapeHtml(item.answer)}">Copy Answer</button>
                <button class="history-item-btn delete" data-id="${item.id}" data-type="qa">Delete</button>
              </div>
            </div>
          </div>
        `;
      }
      
      // Analyze button (for screenshots)
      const analyzeBtn = historyItem.querySelector('.analyze-btn');
      if (analyzeBtn) {
        analyzeBtn.addEventListener('click', async (e) => {
          e.stopPropagation();
          const screenshot = screenshots.find(s => s.id === item.id);
          if (screenshot) {
            await analyzeQuestion(null, screenshot.dataUrl);
          }
        });
      }
      
      // Copy button (for Q&A)
      const copyBtn = historyItem.querySelector('.copy-btn');
      if (copyBtn) {
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const answer = e.target.dataset.answer;
          navigator.clipboard.writeText(answer).then(() => {
            e.target.textContent = '✓ Copied';
            setTimeout(() => {
              e.target.textContent = 'Copy Answer';
            }, 1500);
          });
        });
      }
      
      // Delete button
      const deleteBtn = historyItem.querySelector('.delete');
      if (deleteBtn) {
        deleteBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          deleteHistoryItem(item.id, e.target.dataset.type);
        });
      }
      
      historyList.appendChild(historyItem);
    });
  });
}

function deleteHistoryItem(id, type) {
  if (type === 'screenshot') {
    chrome.storage.local.get(['screenshotHistory'], (result) => {
      const history = result.screenshotHistory || [];
      const updatedHistory = history.filter(item => item.id !== id);
      chrome.storage.local.set({ screenshotHistory: updatedHistory }, () => {
        loadHistory();
      });
    });
  } else if (type === 'qa') {
    chrome.storage.local.get(['qaHistory'], (result) => {
      const history = result.qaHistory || [];
      const updatedHistory = history.filter(item => item.id !== id);
      chrome.storage.local.set({ qaHistory: updatedHistory }, () => {
        loadHistory();
      });
    });
  }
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
    errorMessage.style.background = 'rgba(16, 185, 129, 0.1)';
    errorMessage.style.borderColor = 'var(--success)';
    errorMessage.style.color = 'var(--text-primary)';
  } else if (type === 'warning') {
    errorMessage.style.background = 'rgba(245, 158, 11, 0.1)';
    errorMessage.style.borderColor = 'var(--warning)';
    errorMessage.style.color = 'var(--text-primary)';
  } else {
    errorMessage.style.background = 'rgba(239, 68, 68, 0.1)';
    errorMessage.style.borderColor = 'var(--error)';
    errorMessage.style.color = 'var(--text-primary)';
  }
}

function hideError() {
  errorMessage.classList.add('hidden');
}
