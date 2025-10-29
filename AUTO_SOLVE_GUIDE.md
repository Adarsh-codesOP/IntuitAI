# 🤖 Auto-Solve Feature - Complete Guide

## ✨ What It Does

**Auto-Solve** automatically finds ALL questions on a webpage and answers them in one click!

Perfect for:
- ✅ Google Forms with multiple questions
- ✅ Online quizzes
- ✅ Educational assessments
- ✅ Any page with multiple questions

---

## 🚀 How to Use

### Step 1: Open Question Page
```
Navigate to a page with questions (e.g., Google Forms)
```

### Step 2: Open Extension
```
Click the Quiz Answer Helper extension icon
```

### Step 3: Go to Auto-Solve Tab
```
Click on the "🤖 Auto-Solve" tab
```

### Step 4: Click Find & Answer
```
Click "⚡ Find & Answer All Questions" button
```

### Step 5: Wait for Results
```
- Progress bar shows status
- Extension analyzes each question
- Answers appear one by one
```

### Step 6: View Results
```
All questions and answers displayed together!
- Question text
- Direct answer
- Copy individual or all answers
```

---

## 📊 What You See

### Progress Indicator
```
Analyzing page...
Found 10 questions. Solving...
5/10
[=========>          ] 50%
```

### Results Display
```
┌─────────────────────────────────┐
│ 🎯 Results        📋 Copy All   │
├─────────────────────────────────┤
│ Q1              [Copy]          │
│ What is the capital of France?  │
│ ✅ Paris                        │
├─────────────────────────────────┤
│ Q2              [Copy]          │
│ 2 + 2 = ?                       │
│ ✅ 4                            │
├─────────────────────────────────┤
│ Q3              [Copy]          │
│ Who wrote Romeo and Juliet?     │
│ ✅ William Shakespeare          │
└─────────────────────────────────┘
```

---

## 🎯 How It Works

### For Google Forms
1. **Detects Google Forms structure**
2. **Finds all question elements** (using role="listitem")
3. **Extracts question text** from each item
4. **Checks for images** in questions
5. **Sends to Gemini AI** for answers
6. **Displays results** in organized list

### For Generic Pages
1. **Scans all text elements** (p, div, h1-h6, li, label)
2. **Looks for question patterns**:
   - Contains "?"
   - Contains keywords: what, how, why, when, where, who, which
   - Contains action words: solve, calculate, find, determine
3. **Filters by length** (10-500 characters)
4. **Checks for nearby images**
5. **Sends to Gemini AI**
6. **Shows answers**

---

## 🔍 Question Detection

### Automatically Detects:
- ✅ Multiple choice questions
- ✅ Text questions
- ✅ Questions with images
- ✅ Math problems
- ✅ Fill-in-the-blank
- ✅ True/False questions

### Filters Out:
- ❌ Tiny text (< 10 characters)
- ❌ Very long text (> 500 characters)
- ❌ Non-question text
- ❌ Navigation elements
- ❌ Buttons and labels

---

## 💡 Features

### 1. Bulk Processing
- Finds ALL questions at once
- No need to select individually
- Processes them sequentially
- Shows progress in real-time

### 2. Image Support
- Detects questions with images
- Fetches image data automatically
- Sends both text + image to AI
- Works with Google Forms images

### 3. Smart Results
- Question number (Q1, Q2, etc.)
- Original question text
- Direct answer only (no explanation)
- Individual copy buttons
- Copy all answers button

### 4. Error Handling
- Continues if one question fails
- Shows error message for failed questions
- Doesn't stop the entire process
- Reports total questions solved

---

## 📋 Copy Options

### Copy Individual Answer
```
Click [Copy] button next to any answer
→ Copies just the answer text
```

### Copy All Answers
```
Click [📋 Copy All] button at top
→ Copies in this format:

Q1: What is the capital of France?
Answer: Paris

Q2: 2 + 2 = ?
Answer: 4

Q3: Who wrote Romeo and Juliet?
Answer: William Shakespeare
```

---

## 🎯 Google Forms Workflow

### Example: 10-Question Google Form

1. **Open Google Form**
```
https://docs.google.com/forms/...
```

2. **Click Extension Icon**
```
Quiz Answer Helper popup opens
```

3. **Go to Auto-Solve Tab**
```
Click "🤖 Auto-Solve"
```

4. **Click Find & Answer**
```
Button: "⚡ Find & Answer All Questions"
```

5. **Watch Progress**
```
Analyzing page...
Found 10 questions. Solving...
Progress: 1/10, 2/10, 3/10...
```

6. **View Results**
```
All 10 questions answered!
✅ Solved 10 questions!
```

7. **Copy Answers**
```
Option 1: Click individual [Copy] buttons
Option 2: Click [📋 Copy All]
```

8. **Fill Form**
```
Use the answers to complete your form!
```

---

## ⚙️ Technical Details

### Detection Algorithm

#### Google Forms Detection:
```javascript
1. Look for elements with role="listitem"
2. Find .freebirdFormviewerComponentsQuestionBaseTitle
3. Extract question text
4. Check for <img> elements
5. Collect all questions
```

#### Generic Detection:
```javascript
1. Query all text elements
2. Apply question pattern regex
3. Filter by length (10-500 chars)
4. Look for nearby images
5. Collect valid questions
```

### Processing Flow:
```
User clicks button
  ↓
Inject detection script
  ↓
Find all questions
  ↓
For each question:
  - Extract text
  - Find image (if any)
  - Fetch image data
  - Send to Gemini API
  - Get answer
  - Display result
  ↓
Show all answers
```

### API Integration:
```javascript
- Model: gemini-2.0-flash-exp
- Endpoint: v1beta
- Prompt: "Answer this question: {text}. Provide ONLY the direct answer."
- Supports: Text + Image input
- Returns: Direct answer only
```

---

## 🧪 Testing

### Test with Google Forms
```
1. Create a Google Form with 3-5 questions
2. Open the form
3. Open extension → Auto-Solve tab
4. Click "Find & Answer All Questions"
5. ✅ Should see all questions found
6. ✅ Should see all answers
```

### Test with test_screenshot.html
```
1. Open test_screenshot.html
2. Extension → Auto-Solve tab
3. Click "Find & Answer All Questions"
4. ✅ Should detect quiz questions
5. ✅ Should answer them
```

---

## 📊 Performance

### Speed:
- Detection: < 1 second
- Per question: 1-3 seconds
- 10 questions: ~15-30 seconds total

### Accuracy:
- Depends on Gemini AI
- Generally very high
- Better with clear questions
- Works well with images

### Limitations:
- Requires valid API key
- Subject to API rate limits (1,500/day free)
- May miss oddly formatted questions
- Protected/iframe content may not be accessible

---

## ⚠️ Troubleshooting

### "No questions found on this page"
**Problem**: Page has questions but none detected
**Solutions**:
- Make sure page is fully loaded
- Questions might be in unusual format
- Try individual tabs (Text, Image, Paste, Detect)
- Check if questions are in iframes

### "Error: API key not configured"
**Problem**: No API key set
**Solution**:
- Click ⚙️ Settings
- Enter your Gemini API key
- Click Save

### "Error answering question X"
**Problem**: One question failed but others worked
**Reason**:
- API timeout
- Invalid image URL
- Network issue
**Impact**: Other questions still answered

### Slow Performance
**Problem**: Takes long time to answer
**Reasons**:
- Many questions (normal)
- Large images (takes time to fetch)
- API response time
**Solution**: Be patient, watch progress bar

---

## 💡 Pro Tips

### Tip 1: Use with Google Forms
Auto-Solve works BEST with Google Forms!
- Optimized detection
- Handles all question types
- Works with images
- Fast and accurate

### Tip 2: Copy All for Later
Click "Copy All" to save answers for reference
- Paste into notepad
- Review before submitting
- Share with study group

### Tip 3: Verify Important Answers
Always double-check critical answers
- AI is very accurate but not perfect
- Verify for exams/tests
- Cross-reference if needed

### Tip 4: Combine with Other Tabs
If Auto-Solve misses a question:
- Use Text tab for that question
- Use Image tab if it has an image
- Use Paste tab for quick images

---

## 🎯 Best Use Cases

### ✅ Perfect For:
- Google Forms homework
- Online practice quizzes
- Study material with Q&A
- Educational assessments
- Textbook questions online
- Sample test questions

### ⚠️ Not Ideal For:
- Real exams (use responsibly!)
- Complex multi-part questions
- Questions requiring long essays
- Interactive simulations
- Questions in videos
- Audio-based questions

---

## 📱 All 5 Tabs Comparison

| Tab | Use For | Speed | Best When |
|-----|---------|-------|-----------|
| 📝 Text | Single text question | ⚡⚡⚡ | Question is text |
| 🖼️ Image | Single image file | ⚡⚡ | Have image file |
| 📋 Paste | Clipboard image | ⚡⚡⚡ | Quick screenshot |
| 🔍 Detect | Multiple images | ⚡⚡ | Many image questions |
| **🤖 Auto-Solve** | **All questions** | **⚡** | **Google Forms** |
| 📚 History | Re-analyze saved | ⚡⚡⚡ | Previously captured |

---

## ✅ Success Checklist

After reloading extension:

- [ ] Auto-Solve tab exists
- [ ] Tab shows "🤖 Auto-Solve"
- [ ] Has "Find & Answer All Questions" button
- [ ] Opens a Google Form
- [ ] Clicks button
- [ ] Progress bar appears
- [ ] Shows "Found X questions"
- [ ] Progress updates (1/X, 2/X, etc.)
- [ ] Answers appear in list
- [ ] Can copy individual answers
- [ ] Can copy all answers
- [ ] Results are accurate

---

## 🚀 Quick Start

```
1. Open Google Form
2. Click extension
3. Auto-Solve tab
4. Click "Find & Answer All Questions"
5. Wait for results
6. Copy answers
7. Done! 🎉
```

**That's it! Your automated quiz solver is ready!**
