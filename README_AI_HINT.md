# 🤖 AI Hint Integration Guide

## Overview
Your app now has **AI-powered hints** that automatically generate buggy code and provide pedagogical guidance in the style of H.C. Verma.

## How It Works

### Backend (Python FastAPI Server)
The `ai_hint_server.py` file:
1. Receives a question from the frontend
2. **Automatically generates** a realistic buggy code snippet (simulating a common beginner mistake)
3. Analyzes the bug using error detection
4. Returns a short, encouraging hint without revealing the answer

### Frontend (React/TypeScript)
When student clicks **💡 Use Hint**:
1. Shows "AI Thinking..." loading state
2. Calls backend API at `http://localhost:8000/api/generate-hint`
3. Displays the AI hint in a beautiful panel
4. Triggers your existing sequencing algorithm (streak reset, attempts++, etc.)

---

## 🚀 Setup Instructions

### Step 1: Install Python Dependencies
```bash
pip install openai fastapi uvicorn pydantic
```

### Step 2: Start the AI Hint Server
```bash
cd /workspace
python ai_hint_server.py
```

You should see:
```
🚀 Starting FOSSEE AI Hint Server...
📡 Endpoint: http://localhost:8000/api/generate-hint
🧪 Health check: http://localhost:8000/health
```

### Step 3: Run Your React App
In a separate terminal:
```bash
npm run dev
```

### Step 4: Test the Integration
1. Sign in with Google
2. Select a concept
3. Click **💡 Use Hint** button
4. Watch the AI generate a personalized hint!

---

## 🔑 Key Features

✅ **No manual buggy code needed** - AI generates it dynamically  
✅ **H.C. Verma persona** - Warm, encouraging, never gives direct answers  
✅ **Error detection** - Automatically identifies syntax, logic, type errors  
✅ **Seamless integration** - Works with your existing sequencing algorithm  
✅ **Beautiful UI** - Loading states, smooth animations, toast notifications  

---

## 🎯 What Happens When Student Clicks Hint?

```
Student clicks 💡
    ↓
Frontend shows "AI Thinking..." 
    ↓
Sends question text to backend
    ↓
Backend generates buggy code internally
    ↓
AI analyzes the bug
    ↓
Returns pedagogical hint (4-5 lines max)
    ↓
Frontend displays hint + triggers algorithm rules
    ↓
Streak resets to 0, attempts++
```

---

## 🛠️ Troubleshooting

### "Failed to fetch" error
- Make sure `ai_hint_server.py` is running on port 8000
- Check browser console for CORS issues

### Hint always says "service unavailable"
- Verify your OpenRouter API key is valid
- Check if the model `anthropic/claude-sonnet-4-5` is available

### Want to change the AI model?
Edit `ai_hint_server.py`:
```python
MODEL = "anthropic/claude-sonnet-4-5"  # Change this line
```

---

## 📁 Files Modified/Created

| File | Purpose |
|------|---------|
| `ai_hint_server.py` | NEW - Python backend server |
| `src/App.tsx` | UPDATED - Added `requestAiHint()` function and hint display panel |

---

## 🎓 Demo Script for Teacher

1. **Show the database**: Go to Firebase Console → Firestore Database
2. **Demonstrate live updates**: Click ✅/❌/💡 and show collections updating
3. **Show AI hint**: Click 💡 and explain "The AI generates a common mistake internally and guides the student"
4. **Reset session**: Click "Reset Session" to clear all progress
5. **Explain pedagogy**: "Hints reset streak but don't block learning - students can still master concepts"

---

## ⚠️ Important Notes

- The AI hint server must be running for hints to work
- If the server is down, fallback message shows but algorithm still processes hint usage
- API calls use your OpenRouter credits (~$0.001 per hint)
- In production, restrict CORS origins in `ai_hint_server.py`
