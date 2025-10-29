# ✅ Select Questions Feature - Complete Guide

## 🎯 What's New

**Now you can choose which questions to answer!**

Instead of automatically answering all questions, the Auto-Solve feature now:
1. **Finds all questions** on the page
2. **Shows them with checkboxes**
3. **Let's YOU select** which ones to answer
4. **Answers only selected questions**

---

## 🚀 How to Use

### Step-by-Step Workflow

```
1. Open Google Form (or any quiz page)
2. Click extension icon
3. Go to "🤖 Auto-Solve" tab
4. Click "🔍 Find All Questions"
   ↓
5. All questions appear with checkboxes
6. Select which questions you want answered
7. Click "⚡ Answer Selected Questions"
   ↓
8. Only selected questions get answered!
```

---

## 📊 What You See

### Step 1: Find Questions
```
Click: "🔍 Find All Questions"
  ↓
Analyzing page...
Found 10 questions!
```

### Step 2: Select Questions
```
┌──────────────────────────────────┐
│ ⚡ Answer Selected Questions     │
│ 5 selected                        │
├──────────────────────────────────┤
│ ☑ Q1                             │
│ What is 2+2?                     │
│ Click "Answer Selected" to get   │
├──────────────────────────────────┤
│ ☑ Q2                             │
│ Capital of France?               │
│ Click "Answer Selected" to get   │
├──────────────────────────────────┤
│ ☐ Q3                             │
│ Who wrote Hamlet?                │
│ Click "Answer Selected" to get   │
└──────────────────────────────────┘
```

### Step 3: Get Answers
```
Click: "⚡ Answer Selected Questions"
  ↓
Answering 2 selected questions...
1/2 [===========>    ] 50%
  ↓
✅ Answered 2 questions!

┌──────────────────────────────────┐
│ Q1              [Copy]           │
│ What is 2+2?                     │
│ ✅ 4                             │
├──────────────────────────────────┤
│ Q2              [Copy]           │
│ Capital of France?               │
│ ✅ Paris                         │
└──────────────────────────────────┘
```

---

## ✨ Key Features

### 1. Checkbox Selection
- ✅ Each question has a checkbox
- ✅ Checked by default (all selected)
- ✅ Click to uncheck/check
- ✅ Shows count: "5 selected"

### 2. Two-Step Process
**Step 1**: Find questions (free, no API calls)
**Step 2**: Answer selected (uses API only for selected)

### 3. API Savings
- ✅ Only pay for questions you answer
- ✅ Don't waste API calls on unwanted questions
- ✅ Select 3 out of 10 = only 3 API calls!

### 4. Smart Workflow
- ✅ Review questions first
- ✅ Choose which you need
- ✅ Answer only those
- ✅ Save time and API quota

---

## 💡 Why This Is Better

### Before (Old Way):
```
Click button → Answers ALL 10 questions → Uses 10 API calls
```
**Problems**:
- Can't choose which to answer
- Wastes API calls on unwanted questions
- No control

### After (New Way):
```
Click "Find" → See all 10 questions
             → Select 3 you need
             → Click "Answer Selected"
             → Uses only 3 API calls
```
**Benefits**:
- ✅ Full control
- ✅ Save API quota
- ✅ Review before answering
- ✅ Answer only what you need

---

## 🎯 Use Cases

### Use Case 1: Partial Quiz
**Scenario**: Google Form has 20 questions, you only need 5
**Solution**:
1. Find all 20 questions
2. Select the 5 you need
3. Answer only those 5
4. **Saved 15 API calls!**

### Use Case 2: Already Know Some
**Scenario**: 10 questions, you know 3, need help with 7
**Solution**:
1. Find all 10
2. Uncheck the 3 you know
3. Keep 7 checked
4. Answer those 7
5. **Saved 3 API calls!**

### Use Case 3: Testing One Question
**Scenario**: Want to test if extension works
**Solution**:
1. Find all questions
2. Select just 1
3. Answer it
4. **Used only 1 API call to test!**

---

## 📋 Selection Controls

### Select All (Default)
- All questions checked by default
- Ready to answer all if you want

### Select None
- Uncheck all boxes
- Then pick specific ones

### Select Some
- Check/uncheck as needed
- Mix and match

### Selected Count
- Shows "X selected" at top
- Updates as you check/uncheck
- Know exactly how many API calls

---

## 🔄 Workflow Comparison

### Old Workflow:
```
1. Click "Find & Answer All"
2. Wait for all to be answered
3. (No choice in the process)
```

### New Workflow:
```
1. Click "Find All Questions"
   ↓ (Free, instant)
2. Review questions
3. Select which you want
   ↓ (Your choice!)
4. Click "Answer Selected"
5. Get answers for selected only
   ↓ (API calls only for selected)
```

---

## ⚙️ Technical Details

### Finding Questions (Free):
```javascript
- Scans page DOM
- Detects question patterns
- No API calls
- Instant results
```

### Answering Questions (API Calls):
```javascript
- Only selected questions
- Progress bar shows status
- 1 API call per question
- Can stop/cancel anytime
```

### API Usage:
```
Before: ALL questions → ALL API calls
After:  SELECTED questions → SELECTED API calls

Example:
- Page has 20 questions
- You select 5
- Uses only 5 API calls
- Saves 15 API calls (75% savings!)
```

---

## 🎨 Visual Indicators

### Unanswered Question Card:
```
┌───────────────────────────────┐
│ ☑ Q1                          │ ← Checkbox
│ What is 2+2?                  │ ← Question
│ Click "Answer Selected"...    │ ← Pending status
└───────────────────────────────┘
  ↑ Purple border (unanswered)
```

### Answered Question Card:
```
┌───────────────────────────────┐
│ Q1              [Copy]        │ ← No checkbox
│ What is 2+2?                  │ ← Question
│ ✅ 4                          │ ← Answer
└───────────────────────────────┘
  ↑ Normal border (answered)
```

---

## 💾 Button States

### "🔍 Find All Questions" Button
- **When**: Initial state
- **Action**: Finds questions on page
- **Result**: Shows questions with checkboxes

### "⚡ Answer Selected Questions" Button
- **When**: After questions found
- **Action**: Answers checked questions
- **Result**: Shows answers for selected
- **Appears**: Only when there are unanswered questions

### "📋 Copy All" Button
- **When**: After some questions answered
- **Action**: Copies all Q&A
- **Result**: Text in clipboard

---

## 🧪 Testing Instructions

### Test Selection Feature:

```
1. Reload extension
2. Open test_screenshot.html
3. Go to Auto-Solve tab
4. Click "Find All Questions"
   ✅ Should find 6 quiz questions
5. All checkboxes checked by default
   ✅ Should show "6 selected"
6. Uncheck 3 questions
   ✅ Should show "3 selected"
7. Click "Answer Selected Questions"
   ✅ Should answer only 3
   ✅ Progress shows 1/3, 2/3, 3/3
8. Only 3 questions have answers
   ✅ 3 unanswered still show checkboxes
```

---

## 📊 API Quota Savings

### Free Tier Limits:
- **Gemini Free**: 1,500 requests/day
- **Each question** = 1 request

### Example Savings:

| Scenario | Questions | Selected | API Calls | Savings |
|----------|-----------|----------|-----------|---------|
| Homework | 50 | 10 | 10 | 80% |
| Quiz | 20 | 5 | 5 | 75% |
| Test | 100 | 20 | 20 | 80% |
| Practice | 30 | 30 | 30 | 0% |

**Average Savings: 60-80% of API calls!**

---

## 💡 Pro Tips

### Tip 1: Review First
- Always click "Find All" first
- Review all questions
- Then decide which to answer

### Tip 2: Save API Quota
- Only select questions you truly need
- Uncheck ones you already know
- Be selective!

### Tip 3: Test Incrementally
- Start with 1-2 questions
- Make sure answers are good
- Then do the rest

### Tip 4: Re-select Later
- Answered some questions?
- Find questions again
- Select different ones
- Get more answers

---

## ⚠️ Important Notes

### API Calls:
- **Finding questions**: FREE (no API calls)
- **Answering questions**: USES API (1 per question)
- **Select wisely**: Save your quota!

### Selection Persistence:
- Selections reset if you click "Find" again
- Answer questions, then find more if needed
- Don't refresh page during answering

### Mixed State:
- Can have both answered and unanswered questions
- Answered questions don't have checkboxes
- Unanswered questions have checkboxes

---

## ✅ Checklist

After reloading extension:

- [ ] Auto-Solve tab exists
- [ ] Button says "🔍 Find All Questions"
- [ ] Click button finds questions
- [ ] All questions have checkboxes
- [ ] Shows "X selected" count
- [ ] Can check/uncheck boxes
- [ ] Count updates when checking
- [ ] "⚡ Answer Selected" button appears
- [ ] Click answers only selected
- [ ] Progress shows correct count
- [ ] Answered questions show answers
- [ ] Unanswered still have checkboxes

---

## 🚀 Quick Start

```
1. Open Google Form
2. Extension → Auto-Solve
3. "Find All Questions"
4. Select which you need
5. "Answer Selected Questions"
6. Get only what you need! 🎯
```

**Smart, efficient, and quota-friendly!**
