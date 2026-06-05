# 🚀 Quick Setup Guide

## Step 1: Backend Preparation

Before running the frontend, ensure your FastAPI backend is ready:

```bash
# Navigate to your FastAPI project
cd ai-support-agent

# Install all dependencies
pip install -r requirements.txt

# Make sure ChromaDB data is ingested (if not already done)
python -m app.rag.ingest

# Start the FastAPI server
uvicorn app.main:app --reload
```

**Expected Output:**
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
```

✅ **Backend is ready when you see this message.**

---

## Step 2: Open the Frontend

### Option A: Direct File Opening (Simplest)
```
1. Navigate to the frontend folder
2. Right-click on index.html
3. Select "Open with" → "Your Browser"
```

### Option B: Local Server (Recommended for Development)

**Using Python (Built-in):**
```bash
# Navigate to frontend folder
cd frontend

# Python 3.x
python -m http.server 8080

# Visit: http://localhost:8080
```

**Using Node.js:**
```bash
# Install globally (once)
npm install -g http-server

# Run in frontend folder
http-server

# Visit: http://localhost:8080
```

**Using VS Code Live Server:**
1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Browser opens automatically

---

## Step 3: Verify Connection

When you load the frontend:

### Connection Status Check
Look at the **Status** indicator in the left sidebar:
- 🟢 **Connected** - Backend is running ✅
- 🔴 **Disconnected** - Backend not responding ❌

### If You See "Disconnected"
```
1. Check backend is running: uvicorn app.main:app --reload
2. Verify it's on http://127.0.0.1:8000
3. Refresh the page (Ctrl+R or Cmd+R)
4. Check browser console for detailed errors (F12 → Console)
```

---

## Step 4: Start Chatting! 💬

### First Message
1. **Session ID** appears in the left sidebar (default: "user123")
   - Change it to create a new conversation
   - Same ID = same conversation history

2. **Type a message** in the input box:
   - "Hi, I have a question about my order"
   - "I'm frustrated with your service"
   - "Can you help me with a return?"

3. **Send the message**:
   - Press **Enter** key, OR
   - Click the **Send button** (arrow icon)

4. **Watch for response**:
   - Typing indicator shows (3 animated dots)
   - AI generates response from your backend
   - Message appears with timestamp

---

## 🎯 Understanding the UI

### Left Sidebar (Session Info)
```
┌─────────────────────────┐
│ Session Info            │
├─────────────────────────┤
│ Session ID:             │
│ [user123          ]     │
├─────────────────────────┤
│ Status: Connected       │
│ Messages: 5             │
├─────────────────────────┤
│ Current Sentiment       │
│ ☺️ Positive             │
├─────────────────────────┤
│ ℹ️ This agent remembers │
│    previous chats...    │
└─────────────────────────┘
```

**Key Elements:**
- **Session ID**: Unique conversation identifier (change for new chat)
- **Status**: Green dot = connected to backend
- **Messages**: Count of all messages in conversation
- **Sentiment**: Real-time emotion detection (😊/😐/😞)

### Chat Area (Center)
```
┌────────────────────────────────┐
│ AI Customer Support            │
│ Get instant help with orders   │
├────────────────────────────────┤
│                                │
│          💬 Welcome            │
│     Start a conversation!      │
│                                │
│                                │
│                    You: Hi! ▶  │
│                    14:32 🟢    │
│                                │
│   ◀ AI: Hello! How can I...   │
│      😊 Positive              │
│      14:33                     │
│                                │
├────────────────────────────────┤
│ Type your message...   [Send ▶]│
│ Press Enter to send            │
└────────────────────────────────┘
```

**Key Elements:**
- **Message Bubbles**: 
  - User messages: Right-aligned, blue gradient
  - AI messages: Left-aligned, gray background
- **Sentiment Badge**: Shows detected emotion
- **Timestamps**: When each message was sent
- **Typing Indicator**: Shows when AI is thinking

### Escalation Alert (If Triggered)
```
┌────────────────────────────────┐
│ ⚠️ Human Review Required       │
│ Customer frustration detected  │
└────────────────────────────────┘
```

---

## 🎨 Visual Features

### Sentiment Indicators

| Sentiment | Color | Emoji | Meaning |
|-----------|-------|-------|---------|
| **Positive** | Green | 😊 | Customer is satisfied |
| **Neutral** | Gray | 😐 | Normal, factual tone |
| **Negative** | Red | 😞 | Customer is frustrated |

### Message Status
- **✅ Sent** - Message delivered and stored
- **⏳ Sending** - Message in transit
- **❌ Error** - Message failed to send
- **⏰ Typing** - AI is generating response

### Connection Indicators
- **🟢 Connected** - Backend responding normally
- **🔴 Offline** - Cannot reach backend
- **⚠️ Error** - Connection problem

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| **Enter** | Send message |
| **Shift + Enter** | New line in message |
| **Tab** | Focus next element |
| **Ctrl + R** | Refresh page |
| **F12** | Open developer tools |

---

## 🔍 Testing the System

### Test Case 1: Happy Path
```
Session: user123
Message: "I'd like to know the status of my order"
Expected: Positive sentiment, no escalation
```

### Test Case 2: Frustrated Customer
```
Session: user456
Message: "I'm extremely frustrated with your service! This is terrible"
Expected: Negative sentiment, escalation alert appears
```

### Test Case 3: Return Request
```
Session: user789
Message: "I need to return this product for a refund"
Expected: May trigger escalation, sentiment depends on tone
```

### Test Case 4: Neutral Query
```
Session: user000
Message: "What is your return policy?"
Expected: Neutral sentiment, no escalation
```

---

## 🛠️ Troubleshooting Checklist

### ❓ "Connection Failed"
- [ ] Is FastAPI running? Check terminal for `Uvicorn running on http://127.0.0.1:8000`
- [ ] Is port 8000 available? Try: `lsof -i :8000` (Mac/Linux)
- [ ] Any firewall blocking? Check Windows Defender or antivirus
- [ ] Try different port: Update API_URL in script.js to your port

### ❓ Messages Not Sending
- [ ] Message input is empty? Type before clicking Send
- [ ] Backend responding? Check Console tab in DevTools (F12)
- [ ] Valid JSON? Make sure message doesn't have special characters
- [ ] Session ID valid? Should be alphanumeric

### ❓ Styling Looks Broken
- [ ] Is style.css in same folder as index.html?
- [ ] Did you refresh the page? (Ctrl+F5 for hard refresh)
- [ ] Check console for CSS file errors (F12 → Console)
- [ ] Try incognito mode (might be cache issue)

### ❓ No Sentiment Showing
- [ ] Backend responding with sentiment? Check Network tab
- [ ] Response includes "sentiment" field? Look at response JSON
- [ ] Sentiment value correct? Should be "positive", "neutral", or "negative"

### ❓ Escalation Alert Not Appearing
- [ ] Sending message that triggers escalation? Use "frustrated" or "angry"
- [ ] Backend returning escalation=true? Check Network → Response
- [ ] JavaScript error? Check Console tab (F12)

---

## 📊 Browser Developer Tools

### Access DevTools
- **Chrome/Edge**: F12 or Ctrl+Shift+I
- **Firefox**: F12 or Ctrl+Shift+I
- **Safari**: Cmd+Option+I

### Useful Tabs
1. **Console**: See any JavaScript errors
2. **Network**: Watch API calls in real-time
3. **Application**: View localStorage and session data
4. **Performance**: Check page load speed

### Debug API Call
```javascript
// Paste in Console tab to test:
fetch('http://127.0.0.1:8000/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    session_id: 'test',
    message: 'test'
  })
}).then(r => r.json()).then(console.log)
```

---

## 📱 Mobile Testing

### Test Responsiveness
1. Open DevTools (F12)
2. Click device icon (top-left)
3. Select mobile device or tablet
4. Test touch interactions

### Known Mobile Behaviors
- **Send button**: Icon only (no text) on small screens
- **Sidebar**: Hidden on tablets, shown on desktop
- **Chat bubbles**: Wider on mobile (up to 95% width)
- **Input**: Expands to fill width on mobile

---

## 🚀 Next Steps

### After Successful Setup
1. ✅ Backend running and responding
2. ✅ Frontend loading without errors
3. ✅ Able to send and receive messages
4. ✅ Sentiment detection working
5. ✅ Escalation alerts showing correctly

### Advanced Configuration
1. Change API endpoint for production
2. Customize colors and styling
3. Add authentication/login
4. Deploy to cloud platform
5. Add conversation analytics

### Optimization Ideas
1. Add message search functionality
2. Implement conversation export
3. Add user profiles
4. Create admin dashboard
5. Add real-time notifications

---

## 📞 Getting Help

### Check These Resources
1. **README.md** - Full documentation
2. **Browser Console** (F12) - Error messages
3. **Network Tab** (F12) - API responses
4. **Backend Logs** - Terminal output

### Common Error Messages

#### "Unable to reach the server"
- Make sure FastAPI is running
- Check it's on port 8000
- Verify no firewall is blocking

#### "No internet connection"
- Check your WiFi/Ethernet
- Try pinging a website
- Check Windows/Mac settings

#### "JSON.parse error"
- Backend returned malformed JSON
- Check backend logs for errors
- Restart backend server

---

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ Status shows "Connected" (green dot)
2. ✅ Messages send without errors
3. ✅ AI responses appear within 2-3 seconds
4. ✅ Sentiment badges update correctly
5. ✅ Escalation alerts appear for frustrated messages
6. ✅ No red errors in browser console
7. ✅ UI is responsive on all screen sizes

---

## 🎓 Learning Points

By completing this setup, you've learned about:
- ✅ REST API integration with fetch()
- ✅ Real-time UI updates
- ✅ Error handling and user feedback
- ✅ Responsive web design
- ✅ Vanilla JavaScript event handling
- ✅ Modern CSS animations
- ✅ Full-stack application architecture

**Congratulations! 🎉 You have a fully functional AI support system!**

---

For more detailed information, see **README.md**
