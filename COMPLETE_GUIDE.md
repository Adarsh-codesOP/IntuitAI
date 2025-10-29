# 🚀 Complete Installation & Usage Guide

## 📋 Table of Contents
1. [Get Gemini API Key](#step-1-get-gemini-api-key)
2. [Install Extension in Chrome](#step-2-install-extension-in-chrome)
3. [Configure the Extension](#step-3-configure-the-extension)
4. [How to Use](#step-4-how-to-use)
5. [Troubleshooting](#troubleshooting)

---

## Step 1: Get Gemini API Key

### 1.1 Visit Google AI Studio
1. Open your browser and go to: **https://makersuite.google.com/app/apikey**
   - Or search for "Google AI Studio API Key"

### 1.2 Sign In
1. Sign in with your Google account
2. If prompted, accept the terms of service

### 1.3 Create API Key
1. Click on **"Create API Key"** button
2. You may need to create a new project or select an existing one
3. Click **"Create API key in new project"** (or select existing project)
4. Your API key will be generated (starts with "AIza...")
5. **IMPORTANT**: Click the **copy button** to copy your API key
6. Save it somewhere safe (you'll need it in Step 3)

### 1.4 Note About Free Tier
- Gemini API offers a generous free tier
- Check current limits at: https://ai.google.dev/pricing
- No credit card required for free tier!

---

## Step 2: Install Extension in Chrome

### 2.1 Locate Extension Folder
1. Make sure all files are in the folder: `c:\Users\adars\Desktop\Project\apti-ext`
2. You should see these files:
   - manifest.json
   - popup.html
   - popup.js
   - background.js
   - content.js
   - styles.css
   - icons folder (with icon files)

### 2.2 Open Chrome Extensions Page
1. Open Google Chrome browser
2. In the address bar, type: `chrome://extensions/`
3. Press **Enter**

### 2.3 Enable Developer Mode
1. Look at the **top-right corner** of the page
2. Find the toggle switch labeled **"Developer mode"**
3. Click to enable it (should turn blue/on)

### 2.4 Load the Extension
1. Click the **"Load unpacked"** button (appears after enabling Developer mode)
2. A file browser window will open
3. Navigate to: `c:\Users\adars\Desktop\Project\apti-ext`
4. Click **"Select Folder"**

### 2.5 Verify Installation
1. You should see "Quiz Answer Helper" in your extensions list
2. It should show as "Enabled"
3. You'll see the extension icon (purple gradient with "Q")

### 2.6 Pin Extension to Toolbar (Recommended)
1. Click the **puzzle piece icon** 🧩 in Chrome's toolbar (top-right)
2. Find "Quiz Answer Helper" in the dropdown list
3. Click the **pin icon** 📌 next to it
4. The extension icon will now appear in your toolbar for easy access

---

## Step 3: Configure the Extension

### 3.1 Open Extension Settings
1. Click the **Quiz Answer Helper icon** in your toolbar
2. The popup window will open
3. Click the **settings icon** ⚙️ (gear icon in top-right corner)

### 3.2 Enter API Key
1. In the "Gemini API Key" field, paste your API key (from Step 1)
2. The key should start with "AIza..."
3. Click the **"Save"** button
4. You should see a success message: "API key saved successfully!"
5. Click **"Close"** to exit settings

### 3.3 Verify Configuration
- Your API key is now saved locally in Chrome
- It's encrypted and stored securely on your computer
- You won't need to enter it again unless you clear browser data

---

## Step 4: How to Use

The extension has **4 modes** for answering questions:

### Mode 1: Text Input (Copy & Paste)

**When to use**: When you can copy the question text

**Steps**:
1. Click the extension icon
2. Make sure **"Text Input"** tab is selected (first tab)
3. Copy your question from anywhere (Ctrl+C)
4. Paste it in the text area (Ctrl+V)
5. Click **"Get Answer"**
6. Wait 2-5 seconds
7. Answer appears below!
8. Click the 📋 icon to copy the answer

**Example**:
```
Question: What is the capital of France?
Answer: Paris
```

---

### Mode 2: Image Upload (Drag & Drop)

**When to use**: When you have a screenshot or image file with the question

**Steps**:
1. Click the extension icon
2. Click the **"Image Input"** tab
3. **Option A**: Drag and drop an image file onto the drop zone
4. **Option B**: Click "Choose File" and select an image
5. Preview will appear
6. Click **"Get Answer"**
7. Wait 3-8 seconds (image processing takes longer)
8. Answer appears below!

**Supported formats**: PNG, JPG, JPEG, GIF, WebP

**Tips for best results**:
- Use clear, high-resolution images
- Ensure text is readable and well-lit
- Avoid blurry or low-quality images
- Keep image size under 20MB

---

### Mode 3: Screenshot (New Feature!) 📸

**When to use**: When the question is on your current browser tab

**Steps**:
1. Open the webpage/quiz in a Chrome tab
2. Click the extension icon
3. Click the **"Screenshot"** tab
4. Click **"Take Screenshot"** button
5. The extension will capture the visible area of your tab
6. Screenshot preview appears instantly
7. The screenshot is automatically saved to History
8. Click **"Get Answer"**
9. Answer appears below!

**Benefits**:
- No need to manually save screenshots
- Faster than downloading and uploading
- Automatically saved for later use
- Can re-analyze saved screenshots anytime

**Note**: Only captures the visible portion of the tab (what you can see on screen)

---

### Mode 4: History (Screenshot Library) 🗂️

**When to use**: When you want to re-analyze a previously captured screenshot

**Steps**:
1. Click the extension icon
2. Click the **"History"** tab
3. You'll see all your saved screenshots (up to 20)
4. Each screenshot shows:
   - Thumbnail preview
   - Date and time captured
   - "Analyze" button
   - "Delete" button

**To analyze a saved screenshot**:
1. Click the **"Analyze"** button on any screenshot
2. Wait for the answer
3. Answer appears below!

**To delete a screenshot**:
1. Click the **"Delete"** button on the screenshot you want to remove
2. It's removed instantly

**To clear all history**:
1. Click **"Clear All"** button at the top
2. Confirm the action
3. All screenshots are deleted

**Storage**:
- Screenshots are saved in Chrome's local storage
- Maximum 20 screenshots kept (oldest deleted automatically)
- Takes up minimal space (compressed images)
- Persists even if you close Chrome

---

## 💡 Usage Tips

### For Text Questions:
✅ Copy complete questions including all context
✅ For math problems, include all given information
✅ Use proper formatting (spaces, punctuation)
❌ Don't truncate or abbreviate questions

### For Images:
✅ Use screenshots from high-DPI displays
✅ Ensure good lighting and contrast
✅ Crop to show only relevant content
✅ Use PNG for text (better quality than JPG)
❌ Don't use photos of screens (use screenshot instead)
❌ Avoid handwritten text (unless very clear)

### For Screenshots:
✅ Position question in visible area before capturing
✅ Zoom in for small text
✅ Use the screenshot feature for online quizzes
✅ Review the preview before analyzing
❌ Don't screenshot with overlapping windows

### For History:
✅ Review screenshots before analyzing
✅ Delete duplicates to save space
✅ Use descriptive timestamps to find questions
✅ Clear old screenshots regularly

---

## 🎯 Common Use Cases

### Online Quiz/Test
1. Open quiz in Chrome
2. Use **Screenshot** mode
3. Capture each question
4. Get instant answer
5. Questions saved in History for review

### PDF or Document
1. Take screenshot of question (Windows: Win+Shift+S)
2. Use **Image Upload** mode
3. Upload the screenshot
4. Get answer

### Textbook or Printed Material
1. Take photo with phone/camera
2. Transfer to computer
3. Use **Image Upload** mode
4. Upload photo
5. Get answer

### Digital/Online Content
1. If copyable: Use **Text Input** mode
2. If not copyable: Use **Screenshot** mode
3. Get instant answer

---

## 🔧 Troubleshooting

### Extension won't load?
**Problem**: Error when loading extension in Chrome

**Solutions**:
1. ✅ Check that Developer mode is enabled
2. ✅ Verify all files are in the folder
3. ✅ Look for errors in the extension card (red text)
4. ✅ Try reloading: Click refresh icon on extension card
5. ✅ Remove and re-add the extension

---

### "Please configure your Gemini API key"?
**Problem**: Extension asks for API key even after saving

**Solutions**:
1. ✅ Open settings and check if key is still there
2. ✅ Re-enter and save the API key
3. ✅ Make sure you clicked "Save" button
4. ✅ Check browser console (F12) for errors
5. ✅ Try restarting Chrome

---

### "API request failed" error?
**Problem**: Request to Gemini API fails

**Solutions**:
1. ✅ Check your internet connection
2. ✅ Verify API key is correct (starts with "AIza")
3. ✅ Check if you've exceeded free tier limits
4. ✅ Visit https://makersuite.google.com/app/apikey to verify key
5. ✅ Try generating a new API key
6. ✅ Check Google AI Studio status

---

### Screenshot not capturing?
**Problem**: "Take Screenshot" doesn't work

**Solutions**:
1. ✅ Make sure you're on a normal webpage (not chrome:// pages)
2. ✅ Try reloading the webpage
3. ✅ Check if extension has tab permissions
4. ✅ Restart Chrome
5. ✅ Remove and reinstall extension

---

### Image not recognized?
**Problem**: Extension can't read text from image

**Solutions**:
1. ✅ Use higher resolution image
2. ✅ Ensure text is clear and readable
3. ✅ Check image file isn't corrupted
4. ✅ Try converting to PNG format
5. ✅ Increase contrast/brightness
6. ✅ Use screenshot instead of photo

---

### Answers are incorrect?
**Problem**: Extension gives wrong answers

**Solutions**:
1. ✅ Make question more specific and clear
2. ✅ Include all context and information
3. ✅ For images, ensure text is fully visible
4. ✅ Try rephrasing the question
5. ✅ Verify the question is complete
6. ⚠️ Remember: AI can make mistakes, always verify!

---

### History not saving?
**Problem**: Screenshots don't appear in History

**Solutions**:
1. ✅ Check if screenshot was captured successfully
2. ✅ Look for success message after capture
3. ✅ Check Chrome's storage settings
4. ✅ Try clearing history and capturing again
5. ✅ Reinstall extension if persistent

---

## 📊 Understanding Costs

### Gemini API Pricing (as of 2024)

**Free Tier** (No credit card needed):
- 15 requests per minute
- 1,500 requests per day
- 1 million requests per month

**Text requests**: FREE (within limits)
**Image requests**: FREE (within limits)

This is very generous for student use! You can answer hundreds of questions per day for FREE.

**Monitor usage**: https://console.cloud.google.com/

---

## 🔒 Privacy & Security

### What data is stored?
- ✅ API key (encrypted, local storage)
- ✅ Screenshot history (local storage, up to 20)
- ❌ Questions (NOT stored)
- ❌ Answers (NOT stored)

### What data is sent externally?
- ✅ Questions sent to Gemini API only
- ✅ Images sent to Gemini API only
- ❌ No tracking or analytics
- ❌ No third-party services

### Your API key:
- Stored in Chrome's local storage
- Encrypted by Chrome
- Never shared or transmitted (except to Gemini)
- Only you can access it

### Screenshots:
- Saved locally on your computer
- Not uploaded anywhere automatically
- Only sent to Gemini when you click "Analyze"
- You can delete anytime

---

## ⚡ Quick Reference Card

### Keyboard Shortcuts
- Open extension: Click icon or Alt+Shift+Q (if configured)
- Copy answer: Click 📋 icon
- Clear text: Ctrl+A, Delete

### Button Guide
- ⚙️ = Settings
- 📋 = Copy answer
- ✕ = Remove/Delete
- 🔄 = Reload

### Tab Navigation
1. **Text Input** - For copyable text
2. **Image Input** - For image files
3. **Screenshot** - Capture current tab
4. **History** - View saved screenshots

### Status Messages
- Green background = Success
- Yellow background = Warning
- Red background = Error
- Blue spinner = Loading

---

## 🎓 Best Practices

### Academic Integrity
⚠️ **Important**: Use this tool responsibly!
- Check your institution's policies
- Use for learning and understanding
- Don't use during proctored exams
- Verify answers before submitting
- Use as a study aid, not a cheating tool

### Effective Usage
1. Read the question carefully first
2. Try to answer on your own
3. Use extension to verify/check
4. Learn from the answers
5. Understand the concepts

### Privacy Tips
1. Don't share your API key
2. Clear history after sensitive content
3. Be careful what you screenshot
4. Don't include personal information in questions

---

## 🆘 Getting Help

### Check Documentation
1. README.md - Full documentation
2. PROJECT_SUMMARY.md - Feature overview
3. This file - Installation & usage

### Debug Mode
1. Right-click extension icon
2. Click "Inspect popup"
3. Check Console tab for errors
4. Look for red error messages

### Reinstall Extension
1. Go to chrome://extensions/
2. Click "Remove" on Quiz Answer Helper
3. Follow installation steps again
4. Reconfigure API key

---

## ✅ Final Checklist

Before using the extension, verify:

- [ ] Gemini API key obtained
- [ ] Extension loaded in Chrome
- [ ] Developer mode enabled
- [ ] Extension appears in toolbar (pinned)
- [ ] API key configured in settings
- [ ] Tested with sample question
- [ ] All 4 modes work (Text, Image, Screenshot, History)
- [ ] Understand privacy implications
- [ ] Know how to troubleshoot
- [ ] Read best practices

---

## 🎉 You're Ready!

Your Quiz Answer Helper is fully configured and ready to use!

**Quick Start**:
1. Click extension icon
2. Choose input mode (Text/Image/Screenshot/History)
3. Provide question
4. Click "Get Answer"
5. Review answer
6. Copy if needed

**Remember**: Use responsibly and ethically!

---

## 📞 Quick Support

**Extension won't work?**
→ Check Troubleshooting section

**API key issues?**
→ Regenerate at https://makersuite.google.com/app/apikey

**Screenshots not saving?**
→ Check Chrome storage permissions

**Still stuck?**
→ Review all documentation files

---

**Happy Learning! 📚✨**
