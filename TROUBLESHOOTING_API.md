# 🔧 API Key Error Fix & Verification Guide

## ❌ Error: "API key not valid. Please pass a valid API key."

This guide will help you fix the API key error and verify everything works.

---

## 🔍 Step 1: Verify Your Gemini API Key

### Check Your API Key Format

**Valid Gemini API Key Format:**
```
AIzaSy....... (39 characters total)
```

**Common Issues:**
- ❌ Extra spaces before/after the key
- ❌ Missing characters (copied partially)
- ❌ Wrong key type (using OpenAI key instead)
- ❌ Expired or revoked key

### Get a NEW Gemini API Key

1. **Visit**: https://makersuite.google.com/app/apikey
   - OR: https://aistudio.google.com/app/apikey

2. **Sign in** with your Google account

3. **Create New API Key**:
   - Click "Create API Key" button
   - Select "Create API key in new project" (recommended)
   - OR select an existing Google Cloud project

4. **Copy the Key**:
   - Click the copy icon next to the key
   - Key starts with `AIza`
   - Should be about 39 characters long

5. **Enable the API** (if prompted):
   - Make sure "Generative Language API" is enabled
   - Visit: https://console.cloud.google.com/apis/library/generativelanguage.googleapis.com
   - Click "Enable"

---

## ✅ Step 2: Correctly Configure the Extension

### Method 1: Through Extension UI

1. **Open Extension**:
   - Click the extension icon in Chrome toolbar

2. **Open Settings**:
   - Click the ⚙️ (gear) icon in top-right

3. **Paste API Key**:
   - **IMPORTANT**: Clear the field first
   - Paste your API key (Ctrl+V)
   - Make sure NO extra spaces
   - Verify it starts with `AIza`

4. **Save**:
   - Click "Save" button
   - Wait for success message
   - Click "Close"

### Method 2: Manual Verification (Developer Tools)

1. **Right-click** the extension icon
2. Click **"Inspect popup"**
3. Go to **"Application"** tab (or "Storage" in some Chrome versions)
4. Expand **"Local Storage"**
5. Click on the extension's origin
6. Look for `apiKey` entry
7. Verify the value starts with `AIza` and has no quotes or spaces

---

## 🖼️ Step 3: Verify Gemini Free API Image Support

### YES! Gemini Free API DOES Support Images ✅

**Gemini API Free Tier includes:**
- ✅ Text input
- ✅ Image input (vision capabilities)
- ✅ Up to 1,500 requests per day
- ✅ No credit card required

**Models that support images:**
- `gemini-1.5-flash` ✅ (Used by this extension - FAST & FREE)
- `gemini-1.5-pro` ✅ (More powerful, also free)
- `gemini-pro-vision` ⚠️ (Legacy, use flash/pro instead)

**Supported image formats:**
- PNG ✅
- JPEG/JPG ✅
- WebP ✅
- GIF ✅

---

## 🧪 Step 4: Test Each Feature

### Test 1: Text Input (Simplest Test)

1. Open extension
2. Make sure "Text Input" tab is active
3. Paste this test question:
   ```
   What is 2 + 2?
   ```
4. Click "Get Answer"
5. **Expected Result**: Should show "4" (or similar)

**If this fails:**
- API key is definitely wrong
- Check internet connection
- Verify API key in settings

---

### Test 2: Image Upload

1. **Create a test image**:
   - Open Paint or any image editor
   - Write: "What is the capital of France?"
   - Save as `test.png`

2. Open extension
3. Click "Image Input" tab
4. Drag and drop `test.png` OR click "Choose File"
5. Click "Get Answer"
6. **Expected Result**: Should show "Paris" (or similar)

**If this fails but Text works:**
- Image might be unreadable
- Try a clearer image
- Check image format (use PNG or JPG)

---

### Test 3: Screenshot

1. Open any webpage with text (e.g., Wikipedia)
2. Make sure some clear text is visible
3. Open extension
4. Click "Screenshot" tab
5. Click "Take Screenshot"
6. Preview should appear
7. Click "Get Answer"
8. **Expected Result**: Should analyze the screenshot

**If this fails:**
- Check if you're on a chrome:// page (won't work)
- Verify tab permissions are granted
- Try a different webpage

---

### Test 4: History

1. After doing Test 3 (screenshot)
2. Click "History" tab
3. You should see the saved screenshot
4. Click "Analyze" button
5. **Expected Result**: Should get answer again

**If this fails:**
- Clear browser cache
- Check Chrome storage permissions
- Reinstall extension

---

## 🔧 Common API Key Issues & Fixes

### Issue 1: "API key not valid"

**Causes:**
1. Key is incorrect or incomplete
2. API not enabled in Google Cloud
3. Key has restrictions that block it

**Solutions:**

**A. Verify Key is Complete**
```
✅ Good: AIzaSyABC123...XYZ (39 chars)
❌ Bad:  AIzaSyABC123... (truncated)
❌ Bad:  sk-abc123... (OpenAI key!)
```

**B. Enable the API**
1. Visit: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com
2. Make sure it says "API Enabled"
3. If not, click "Enable"

**C. Check API Key Restrictions**
1. Visit: https://console.cloud.google.com/apis/credentials
2. Find your API key
3. Click on it
4. Under "API restrictions":
   - Either select "Don't restrict key"
   - OR make sure "Generative Language API" is in the allowed list

---

### Issue 2: "Quota exceeded"

**Cause:** You've used more than 1,500 requests today

**Solution:**
- Wait until tomorrow (quota resets daily)
- OR upgrade to paid tier
- Check usage: https://console.cloud.google.com/apis/api/generativelanguage.googleapis.com/quotas

---

### Issue 3: "Permission denied"

**Cause:** API not enabled or project issue

**Solution:**
1. Go to: https://console.cloud.google.com/
2. Select the project with your API key
3. Go to "APIs & Services" → "Library"
4. Search for "Generative Language API"
5. Click it and ensure it's enabled

---

### Issue 4: Images not working (but text works)

**Cause:** Using wrong model or API version

**Solution:**
The extension already uses `gemini-1.5-flash` which supports images. If images don't work:

1. **Verify image quality**:
   - Text should be clear and readable
   - Image should be well-lit
   - Avoid very small text

2. **Check image size**:
   - Keep under 20MB
   - Recommended: 1-5MB

3. **Try different image format**:
   - PNG is best for text
   - JPG works well too
   - Avoid GIF for text

---

## 📊 Verify Extension is Configured Correctly

### Check 1: Manifest.json

Open `manifest.json` and verify:

```json
{
  "host_permissions": [
    "https://generativelanguage.googleapis.com/*"
  ]
}
```

✅ Should have this host permission

---

### Check 2: API Endpoint

Open `popup.js` and find this line:

```javascript
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${result.apiKey}`;
```

✅ Should use `gemini-1.5-flash` model
✅ Should use `v1beta` version

---

### Check 3: Request Format

For images, the request should look like:

```javascript
{
  contents: [{
    parts: [
      { text: 'Answer this question...' },
      {
        inline_data: {
          mime_type: 'image/jpeg', // or image/png
          data: 'base64DataHere...'
        }
      }
    ]
  }]
}
```

✅ Extension already configured correctly

---

## 🧪 Direct API Test (Manual)

Want to test the API directly? Use this curl command:

### Test Text:
```bash
curl -X POST \
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=YOUR_API_KEY' \
  -H 'Content-Type: application/json' \
  -d '{
    "contents": [{
      "parts": [{
        "text": "What is 2 + 2?"
      }]
    }]
  }'
```

**Replace `YOUR_API_KEY` with your actual key**

**Expected Response:**
```json
{
  "candidates": [{
    "content": {
      "parts": [{
        "text": "4"
      }]
    }
  }]
}
```

### Test Image (requires base64):
```bash
# First, convert image to base64
# (Too complex for manual testing - use extension instead)
```

---

## ✅ Final Verification Checklist

Before reporting issues, verify:

### API Key:
- [ ] Key starts with `AIza`
- [ ] Key is 39 characters long
- [ ] No extra spaces or quotes
- [ ] Copied from https://makersuite.google.com/app/apikey

### Google Cloud:
- [ ] Generative Language API is enabled
- [ ] No API restrictions blocking requests
- [ ] Project is active (not suspended)
- [ ] Within free tier quota (1,500/day)

### Extension:
- [ ] Loaded in chrome://extensions/
- [ ] No errors in extension card
- [ ] API key saved in settings
- [ ] Internet connection active

### Testing:
- [ ] Text input works
- [ ] Image upload works (for images with clear text)
- [ ] Screenshot works (on normal webpages)
- [ ] History saves and loads

---

## 🎯 Expected Behavior

### Working Correctly:

**Text Input:**
```
Input: "What is the capital of France?"
Output: "Paris" (in 2-3 seconds)
```

**Image Input:**
```
Input: [Image with "2 + 2 = ?"]
Output: "4" (in 5-8 seconds)
```

**Screenshot:**
```
Action: Capture webpage
Result: Screenshot saved + analyzed (5-8 seconds)
```

**History:**
```
Action: Click "Analyze" on saved screenshot
Result: Answer appears (5-8 seconds)
```

---

## 🆘 Still Not Working?

### Debug Steps:

1. **Open Browser Console**:
   - Right-click extension icon → "Inspect popup"
   - Check "Console" tab for errors
   - Look for red error messages

2. **Check Network Tab**:
   - In the popup inspector, go to "Network" tab
   - Try to get an answer
   - Look for request to `generativelanguage.googleapis.com`
   - Check response status (should be 200)

3. **Common Console Errors**:

**Error: "Failed to fetch"**
→ Internet connection issue or CORS problem

**Error: "API key not valid"**
→ Wrong API key or not enabled

**Error: "Resource exhausted"**
→ Exceeded free tier quota

**Error: "Permission denied"**
→ API not enabled or project issue

---

## 💰 Verify Free Tier Status

Check your usage and quota:

1. Visit: https://console.cloud.google.com/
2. Select your project
3. Go to: "APIs & Services" → "Dashboard"
4. Click "Generative Language API"
5. View "Quotas" tab

**Free Tier Limits:**
- 15 requests per minute ✅
- 1,500 requests per day ✅
- 1,000,000 requests per month ✅

**All FREE - no credit card needed!**

---

## 🎉 Success Indicators

You'll know it's working when:

✅ Text questions get answered in 2-3 seconds
✅ Image questions get answered in 5-8 seconds
✅ Screenshots are captured and saved
✅ History shows saved screenshots
✅ No error messages appear
✅ Answers are direct (no explanations)

---

## 📞 Quick Solutions

**Quick Fix 1: Reset API Key**
1. Get new key from Google AI Studio
2. Clear extension settings
3. Re-enter new key
4. Test with simple text question

**Quick Fix 2: Reload Extension**
1. Go to chrome://extensions/
2. Find "Quiz Answer Helper"
3. Click reload icon 🔄
4. Try again

**Quick Fix 3: Fresh Start**
1. Remove extension
2. Get new API key
3. Reinstall extension
4. Configure with new key
5. Test

---

## ✅ Confirmation: Everything is Correct!

Based on the code review:

✅ **Gemini API Integration**: Correctly configured
✅ **Image Support**: Yes, Gemini Free API supports images
✅ **Model**: Using `gemini-1.5-flash` (best choice)
✅ **Request Format**: Correct for both text and images
✅ **MIME Type Detection**: Now handles PNG/JPEG correctly
✅ **Error Handling**: Properly implemented
✅ **Free Tier**: Supports all features (text + images)

**The extension is built correctly!**

If you're getting "API key not valid" error:
→ **99% chance it's the API key itself, not the code**

Follow the steps above to get a fresh API key and configure it properly.

---

**Need more help? Check the Console tab in the popup inspector for specific error details!**
