# 📋 Installation Checklist

Follow these steps to get your Quiz Answer Helper extension up and running!

## ✅ Pre-Installation Checklist

- [ ] You have Google Chrome installed (or any Chromium-based browser)
- [ ] You have an internet connection
- [ ] All project files are downloaded/present in the `apti-ext` folder

## 📝 Step-by-Step Installation

### Step 1: Get OpenAI API Key ⭐ REQUIRED

- [ ] Visit https://platform.openai.com/
- [ ] Create an account or sign in
- [ ] Navigate to https://platform.openai.com/api-keys
- [ ] Click "Create new secret key"
- [ ] Give it a name (e.g., "Quiz Helper")
- [ ] **COPY THE KEY** (starts with `sk-`)
- [ ] Save it somewhere secure (you'll need it in Step 3)

> ⚠️ **Important**: You won't be able to see this key again! Keep it safe.

### Step 2: Load Extension into Chrome

- [ ] Open Google Chrome
- [ ] Type `chrome://extensions/` in the address bar and press Enter
- [ ] Look for "Developer mode" toggle in the top-right corner
- [ ] **Enable Developer mode** (switch should be blue/on)
- [ ] Click the **"Load unpacked"** button (top-left area)
- [ ] Navigate to your `apti-ext` folder
- [ ] Click **"Select Folder"**
- [ ] Extension should now appear in your extensions list

### Step 3: Pin Extension (Optional but Recommended)

- [ ] Look for the puzzle piece icon 🧩 in Chrome's toolbar (top-right)
- [ ] Click the puzzle piece icon
- [ ] Find "Quiz Answer Helper" in the dropdown
- [ ] Click the pin icon 📌 next to it
- [ ] The extension icon should now be visible in your toolbar

### Step 4: Configure API Key

- [ ] Click the Quiz Answer Helper extension icon in your toolbar
- [ ] Click the settings icon ⚙️ (top-right of popup)
- [ ] Paste your OpenAI API key in the input field
- [ ] Click **"Save"**
- [ ] You should see a success message
- [ ] Click **"Close"** to exit settings

### Step 5: Test the Extension

#### Test with Text Input:

- [ ] Click the extension icon
- [ ] Ensure "Text Input" tab is selected
- [ ] Paste this test question: `What is 2 + 2?`
- [ ] Click **"Get Answer"**
- [ ] Wait for the response (should say "4" or similar)
- [ ] ✅ If you got an answer, text mode works!

#### Test with Image Input (Optional):

- [ ] Click the extension icon
- [ ] Click the "Image Input" tab
- [ ] Take a screenshot of any simple question or create a simple image with text
- [ ] Drag and drop the image onto the drop zone OR click "Choose File"
- [ ] Click **"Get Answer"**
- [ ] Wait for the response
- [ ] ✅ If you got an answer, image mode works!

## 🎉 You're Done!

If all the above steps are checked, your extension is fully installed and working!

## 🔧 Troubleshooting

### Extension doesn't appear in Chrome?

**Check:**
- [ ] Developer mode is enabled
- [ ] You selected the correct folder (`apti-ext`)
- [ ] All files are present (especially `manifest.json`)

**Try:**
- Reload the extension (click the refresh icon on the extension card)
- Remove and re-add the extension

### "Please configure your OpenAI API key" error?

**Check:**
- [ ] You saved the API key in settings
- [ ] The key starts with `sk-`
- [ ] You clicked "Save" after pasting the key

**Try:**
- Re-enter the API key and save again
- Check the browser console for errors (right-click extension popup → Inspect)

### No answer received?

**Check:**
- [ ] Your internet connection is working
- [ ] Your OpenAI API key is valid
- [ ] You have credits in your OpenAI account (check https://platform.openai.com/account/usage)

**Try:**
- Check OpenAI API status at https://status.openai.com/
- Verify your API key hasn't been revoked
- Try a simpler question

### Image not recognized?

**Check:**
- [ ] Image file is a standard format (PNG, JPG, JPEG)
- [ ] Image text is clear and readable
- [ ] Image isn't too large (< 20MB recommended)

**Try:**
- Use a clearer/higher quality image
- Try a screenshot instead of a photo
- Ensure text in image is well-lit and in focus

## 📊 Verify Your Setup

After installation, verify:

- [x] Extension icon appears in Chrome toolbar
- [x] Clicking icon opens the popup window
- [x] Settings can be opened and API key can be saved
- [x] Text input accepts and processes questions
- [x] Image input accepts drag-and-drop
- [x] Answers appear in the results section
- [x] Copy button works

## 💡 Quick Tips

1. **Pin the extension** for easy access
2. **Keep your API key secret** - never share it
3. **Monitor your usage** at https://platform.openai.com/account/usage
4. **Test with simple questions first** to ensure it's working
5. **For images, clarity matters** - clear, well-lit text works best

## 🆘 Still Having Issues?

1. Check the detailed `README.md` file
2. Read the `SETUP.md` guide
3. Look at the `PROJECT_SUMMARY.md` for more information
4. Check browser console for errors (F12 → Console tab)
5. Verify all files are present in the extension folder

## 📚 Next Steps

Now that your extension is installed:

- 📖 Read `README.md` for full documentation
- 🎯 Check `PROJECT_SUMMARY.md` for features overview
- 💰 Monitor your API usage to control costs
- 🎓 Use responsibly and ethically

---

**Congratulations! Your Quiz Answer Helper is ready to use! 🎊**
