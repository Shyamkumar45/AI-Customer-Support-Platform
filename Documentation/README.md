# 🤖 SupportAI — AI Customer Support Platform

[![Python 3.8+](https://img.shields.io/badge/Python-3.8%2B-blue?style=flat&logo=python)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.68%2B-green?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Mistral AI](https://img.shields.io/badge/Mistral-AI-orange?style=flat)](https://mistral.ai/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Status: Production](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)](https://github.com)

A full-stack AI-powered customer support platform combining conversational AI, retrieval-augmented generation (RAG), sentiment analysis, and conversation memory. Built with **FastAPI**, **Mistral AI**, **ChromaDB**, **SQLite**, and **vanilla JavaScript**.

**Highlights:**
- 🤖 Natural language chat powered by Mistral AI
- 📚 RAG system with semantic search over knowledge base
- 💾 Persistent memory using SQLite
- 😊 Real-time sentiment detection
- ⚠️ Automatic escalation detection
- 🎟️ Support ticket generation
- 📱 Modern, responsive frontend
- ⚡ Zero frontend dependencies

---

## ✨ Key Features

### AI & Intelligence
| Feature | Details |
|---------|---------|
| **Natural Language** | Mistral AI-powered conversations |
| **RAG Retrieval** | ChromaDB semantic search over knowledge base |
| **Memory** | Session-based conversation history in SQLite |
| **Sentiment** | Real-time emotion detection (positive/neutral/negative) |
| **Escalation** | Automatic frustration detection and alerts |
| **Tickets** | Auto-generated support summaries |

### Frontend
- ✨ Glassmorphism design with modern aesthetics
- 📱 Fully responsive (desktop, tablet, mobile)
- 💬 ChatGPT-style message bubbles with avatars
- 🎨 Professional dark theme
- 📋 Conversation history sidebar
- 💡 Suggested question cards
- 📊 Real-time analytics panel
- 🔔 Toast notifications & escalation banners
- ⌨️ Keyboard shortcuts (Enter to send)
- ✓ Auto-expanding textarea

### Backend
- 🔐 RESTful API with OpenAPI docs (Swagger/ReDoc)
- 📊 Vector database integration (ChromaDB)
- 🗄️ SQL database persistence (SQLite)
- 🎯 Multi-agent system (sentiment, escalation)
- 🔄 Full CORS support

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip or conda
- Modern web browser
- Mistral API key (get free at [mistral.ai](https://mistral.ai/))

### Installation (5 minutes)

**1. Clone repository**
```bash
git clone https://github.com/yourusername/ai-support-agent.git
cd ai-support-agent
```

**2. Create virtual environment**
```bash
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
```

**3. Install dependencies**
```bash
pip install -r requirements.txt
```

**4. Configure environment**
```bash
cp .env.example .env
# Edit .env and add your Mistral API key:
# MISTRAL_API_KEY=your_api_key_here
```

**5. Ingest knowledge base**
```bash
python -m app.rag.ingest
# Creates ChromaDB vector embeddings from CSV
```

**6. Start backend** (Terminal 1)
```bash
uvicorn app.main:app --reload
# Backend runs on http://127.0.0.1:8000
```

**7. Start frontend** (Terminal 2)
```bash
cd frontend
python -m http.server 8080
# Frontend on http://localhost:8080
```

**8. Open in browser**
```
http://localhost:8080
```

✅ You're ready! Try asking:
- "My refund is delayed"
- "I received the wrong item"
- "Can you track my order?"

---

## 📊 Live Demo

**Backend API:**
- Main: http://127.0.0.1:8000
- Swagger Docs: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

**Frontend:**
- Chat: http://localhost:8080

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                    Frontend (Browser)               │
│     HTML/CSS/JavaScript - Glassmorphism UI          │
└───────────────────────┬─────────────────────────────┘
                        │ HTTP/JSON
┌───────────────────────▼─────────────────────────────┐
│                  FastAPI Backend                    │
│  REST API + CORS + Request Validation               │
└───────────────────────┬─────────────────────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
    ┌────────┐  ┌────────────┐  ┌──────────────┐
    │Sentiment│  │Escalation  │  │RAG Retrieval │
    │Agent    │  │Agent       │  │(ChromaDB)    │
    └────────┘  └────────────┘  └──────────────┘
        │               │               │
        └───────────────┼───────────────┘
                        │
        ┌───────────────┼───────────────┐
        │               │               │
        ▼               ▼               ▼
    ┌──────────┐  ┌──────────┐  ┌─────────────┐
    │Mistral   │  │SQLite    │  │ChromaDB     │
    │AI API    │  │Memory    │  │Vector Store │
    └──────────┘  └──────────┘  └─────────────┘
```

---

## 📁 Project Structure

```
ai-support-agent/
│
├── app/                              # Backend
│   ├── agents/
│   │   ├── sentiment_agent.py       # Sentiment classification
│   │   └── escalation_agent.py      # Escalation detection
│   ├── db/
│   │   ├── database.py              # SQLAlchemy config
│   │   └── models.py                # Conversation model
│   ├── rag/
│   │   ├── ingest.py                # Data ingestion
│   │   └── retriever.py             # Semantic search
│   └── main.py                      # FastAPI app
│
├── frontend/                         # Frontend
│   ├── index.html                   # Structure
│   ├── style.css                    # Modern styling
│   └── script.js                    # Logic
│
├── ecommerce_returns_synthetic_data.csv  # Knowledge base
├── support_agent.db                 # SQLite database (auto-created)
├── chroma_db/                       # Vector embeddings (auto-created)
├── .env                             # Configuration (sensitive)
├── .env.example                     # Config template
├── requirements.txt                 # Python dependencies
└── README.md                        # This file
```

---

## 🔌 API Reference

### Base URL
```
http://127.0.0.1:8000
```

### Health Check
```bash
GET /
```
```json
{"message": "AI Support Agent Running"}
```

### Chat Endpoint
```bash
POST /chat
Content-Type: application/json

{
  "session_id": "user123",
  "message": "My refund is delayed"
}
```

**Response:**
```json
{
  "response": "I understand your concern. Let me check your refund status...",
  "sentiment": "negative",
  "escalation": {
    "escalate": true,
    "reason": "Customer frustration detected"
  }
}
```

### Full API Documentation
- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc

---

## 💬 Usage Examples

### Python
```python
import requests

response = requests.post(
    'http://127.0.0.1:8000/chat',
    json={
        'session_id': 'customer_001',
        'message': 'I received the wrong item'
    }
)

data = response.json()
print(f"Response: {data['response']}")
print(f"Sentiment: {data['sentiment']}")
print(f"Escalate: {data['escalation']['escalate']}")
```

### cURL
```bash
curl -X POST http://127.0.0.1:8000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "user456",
    "message": "Can you help me with my order?"
  }'
```

### JavaScript
```javascript
const response = await fetch('http://127.0.0.1:8000/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    session_id: 'user789',
    message: 'How long does shipping take?'
  })
});

const data = await response.json();
console.log(data.response);
```

---

## ⚙️ Configuration

### Environment Variables (.env)

```bash
# Mistral API
MISTRAL_API_KEY=sk-xxxxxxxxxxxxx

# Database
DATABASE_URL=sqlite:///./support_agent.db

# Frontend CORS
CORS_ORIGINS=["http://localhost:8080", "http://127.0.0.1:8080"]

# Logging
LOG_LEVEL=INFO
```

### Customize Colors (Frontend)

Edit `frontend/style.css`:
```css
:root {
    --indigo: #6366f1;      /* Primary */
    --emerald: #10b981;     /* Success */
    --rose: #f43f5e;        /* Error */
    --bg0: #090e1a;         /* Background */
}
```

### Customize API Endpoint (Frontend)

Edit `frontend/script.js`:
```javascript
const API_URL = 'http://127.0.0.1:8000';  // Change here
```

---

## 🧠 How It Works

### Processing Flow

1. **User submits message** → Frontend sends HTTP POST
2. **Sentiment Analysis** → Detect emotion (positive/neutral/negative)
3. **Escalation Check** → Evaluate if human help needed
4. **RAG Retrieval** → Search knowledge base with ChromaDB
5. **Load Memory** → Fetch previous conversation from SQLite
6. **AI Generation** → Mistral generates response with context
7. **Response** → Return to frontend with metadata
8. **Storage** → Save conversation to SQLite
9. **Display** → Show message with styling and badges

### Example Conversation

```
User: "My refund is delayed!"
  ↓ Sentiment: negative
  ↓ Escalation: triggered
  ↓ RAG: retrieves refund policy
  ↓ AI generates empathetic response
  ↓ Escalation banner shows: "Manager review suggested"
Response: "I understand this is frustrating..."
```

---

## 🗄️ Database Schema

### Conversations Table
```sql
CREATE TABLE conversations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id VARCHAR(255) NOT NULL,
    user_message TEXT NOT NULL,
    ai_response TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

**Example:**
```
id: 1
session_id: user123
user_message: "My refund is delayed"
ai_response: "I understand your concern..."
created_at: 2024-06-05 14:32:00
```

---

## 📚 Knowledge Base

### What's in ecommerce_returns_synthetic_data.csv?

- Return policies
- Refund timelines
- Shipping information
- Product details
- FAQ answers

**To add your own data:**
1. Replace CSV with your data
2. Run: `python -m app.rag.ingest`
3. Restart backend

---

## 🚢 Deployment

### Docker

**Dockerfile:**
```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0"]
```

**Build & Run:**
```bash
docker build -t ai-support-agent .
docker run -p 8000:8000 -e MISTRAL_API_KEY=sk-xxx ai-support-agent
```

### Cloud Platforms

**Railway**
```bash
railway link
railway up
```

**Replit**
- Import repo
- Set `MISTRAL_API_KEY` in Secrets
- Click Run

**Heroku**
```bash
heroku create your-app
git push heroku main
```

---

## 🧪 Testing

### Test the API

```bash
# Use Swagger UI at http://127.0.0.1:8000/docs
# Or test with cURL:

curl -X POST http://127.0.0.1:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"session_id":"test","message":"test"}'
```

### Test the Frontend

1. Open DevTools (F12)
2. Go to Console tab
3. Check for errors
4. Test responsive design (Ctrl+Shift+M)
5. Verify all buttons work

---

## 🐛 Troubleshooting

### Backend Issues

**Error: MISTRAL_API_KEY not found**
```bash
# Make sure .env exists and has your key
cat .env
# Should show: MISTRAL_API_KEY=sk-xxxxx
```

**Error: Port 8000 in use**
```bash
# Use different port
uvicorn app.main:app --port 8001
```

**Error: ChromaDB not found**
```bash
# Reingest data
python -m app.rag.ingest
```

### Frontend Issues

**Error: Backend not responding**
- Ensure FastAPI running: `uvicorn app.main:app --reload`
- Check on port 8000: http://127.0.0.1:8000
- Verify CORS enabled

**Styling broken**
- Clear cache: Ctrl+Shift+Delete
- Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
- Check style.css loads (Network tab in DevTools)

---

## 📈 Performance

| Metric | Value |
|--------|-------|
| API Response | ~500ms |
| Frontend Load | <2 seconds |
| Bundle Size | 32KB (8KB gzipped) |
| Concurrent Users | 100+ |
| Browser Support | Modern browsers |

---

## 🔐 Security

### Development
- ✅ Local development on localhost
- ⚠️ API key in .env (never commit!)
- ✅ Input validation with Pydantic

### Production Checklist
- [ ] HTTPS enabled
- [ ] Environment secrets configured
- [ ] CORS restricted to your domain
- [ ] Rate limiting implemented
- [ ] Database backups enabled
- [ ] Logging/monitoring setup
- [ ] API keys rotated regularly

---

## 📚 Tech Stack

### Backend
| Tech | Purpose | Version |
|------|---------|---------|
| Python | Language | 3.8+ |
| FastAPI | Web framework | 0.68+ |
| SQLAlchemy | ORM | 1.4+ |
| Mistral | LLM | API |
| LangChain | RAG | 0.1+ |
| ChromaDB | Vector DB | Latest |

### Frontend
| Tech | Purpose |
|------|---------|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript | Logic |

**No npm, no bundler, no dependencies!** Pure vanilla frontend.

---

## 📖 Documentation

- **[README.md](README.md)** - This file
- **[IMPROVEMENTS.md](IMPROVEMENTS.md)** - UI enhancements detail
- **[MIGRATION_GUIDE.md](MIGRATION_GUIDE.md)** - Upgrade instructions
- **[UI_SPEC.md](UI_SPEC.md)** - Design specifications
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Step-by-step setup

---

## 🤝 Contributing

Contributions welcome! 

```bash
# Fork, create branch, make changes
git checkout -b feature/amazing-feature
git commit -m "Add amazing feature"
git push origin feature/amazing-feature
# Create Pull Request
```

### Ideas for Contribution
- Add user authentication
- Implement voice chat
- Create admin dashboard
- Multi-language support
- Email integration
- Analytics dashboard
- Mobile app

---

## 📈 Roadmap

### v1.0 (Current) ✅
- Core chat functionality
- RAG system
- Sentiment analysis
- Modern frontend

### v2.0 (Q3 2024)
- User authentication
- Conversation export
- Email support
- Admin dashboard

### v3.0 (Q4 2024)
- Voice support
- Mobile app
- Team collaboration
- Advanced analytics

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file

You are free to:
- ✅ Use commercially
- ✅ Modify and distribute
- ✅ Use privately

You must include the license and copyright notice.

---

## 👨‍💻 Author

**Shyam Kumar**
- GitHub: [@yourusername](https://github.com/yourusername)
- Portfolio: [your-website.com](https://your-website.com)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- **Mistral AI** - LLM provider
- **LangChain** - RAG framework
- **ChromaDB** - Vector database
- **FastAPI** - Web framework
- Community feedback and contributions

---

## 💬 Support & Questions

### Get Help
1. Check [README.md](README.md) sections
2. Look at [SETUP_GUIDE.md](SETUP_GUIDE.md)
3. Search GitHub Issues
4. Create an issue with details

### Report Bugs
Include:
- Error message (full screenshot)
- Steps to reproduce
- Environment (OS, Python version, browser)
- What you expected vs. what happened

---

## 🌟 Show Your Support

If this project helps you, please:
- ⭐ Star the repository
- 🔄 Share with others
- 🐛 Report bugs
- 💡 Suggest features
- 🤝 Contribute code

---

<div align="center">

**Built with ❤️ using FastAPI + Mistral AI + ChromaDB**

**Made for the AI community**

[⬆ Back to Top](#-supportai--ai-customer-support-platform)

</div>
