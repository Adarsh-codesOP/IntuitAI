# Quick Setup Guide

## Step 1: Get Gemini API Key (Required)

1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Select or create a project
5. Copy the key (it starts with "AIza")
6. **Important**: Keep this key secure and never share it

**Note**: Gemini API has a generous free tier - no credit card needed!

## Step 2: Load Extension in Chrome

1. Open Google Chrome
2. Type `chrome://extensions/` in the address bar and press Enter
3. Enable **"Developer mode"** (toggle switch in the top-right corner)
4. Click **"Load unpacked"** button
5. Navigate to and select this folder (`apti-ext`)
6. The extension will appear in your extensions list
7. Pin the extension to your toolbar for easy access (click the puzzle icon, then pin)

## Step 3: Configure API Key

1. Click the extension icon in your Chrome toolbar
2. Click the settings icon (⚙️) in the top-right
3. Paste your Gemini API key
4. Click "Save"
5. Close the settings panel

## Step 4: Use the Extension

### For Text Questions:
1. Copy the question text
2. Click the extension icon
3. Paste the question in the text area
4. Click "Get Answer"

### For Image Questions:
1. Click the extension icon
2. Click the "Image Input" tab
3. Either:
   - Drag and drop an image of the question
   - Click "Choose File" to select an image
4. Click "Get Answer"

### For Screenshot (NEW!):
1. Open the webpage with the question
2. Click the extension icon
3. Click the "Screenshot" tab
4. Click "Take Screenshot"
5. Click "Get Answer"
6. Screenshot is auto-saved to History!

### For History:
1. Click the extension icon
2. Click the "History" tab
3. Click "Analyze" on any saved screenshot
4. Get instant answer!

## Troubleshooting

### Extension won't load?
- Make sure all files are present (manifest.json, popup.html, popup.js, styles.css)
- Check that the icons folder exists with icon files
- Try reloading the extension

### Not getting answers?
- Verify your API key is correct (starts with "AIza")
- Check you have API quota at https://console.cloud.google.com/
- Make sure you have internet connection
- Check the browser console for errors (right-click extension → Inspect)

### Screenshot not working?
- Make sure you're on a normal webpage (not chrome:// pages)
- Try reloading the webpage
- Check if extension has permissions
- Restart Chrome if needed

### API Costs
- **FREE TIER**: 15 requests/min, 1,500/day, 1M/month
- Text questions: FREE
- Image questions: FREE
- Screenshot questions: FREE
- Check usage at: https://console.cloud.google.com/

## Tips

- For best results, make questions clear and complete
- For images, ensure text is readable and well-lit
- You can copy the answer by clicking the clipboard icon (📋)
- The extension stores your API key locally - it never leaves your browser

## Privacy

- Your API key is stored only in Chrome's local storage
- Screenshots saved locally (up to 20, can be deleted anytime)
- Questions are sent only to Google Gemini API
- No data is collected or stored by this extension

## Features

✅ **4 Input Modes**:
1. **Text Input** - Copy & paste questions
2. **Image Upload** - Drag & drop or select image files  
3. **Screenshot** - Capture current tab instantly
4. **History** - Access up to 20 saved screenshots

✅ **Auto-save Screenshots** - Every screenshot is saved to local storage

✅ **Direct Answers** - No explanations, just the answer

✅ **Free to Use** - Gemini's generous free tier

---

Need help? Check the full README.md file for more details.
