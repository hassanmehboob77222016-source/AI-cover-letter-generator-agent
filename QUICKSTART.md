# Cover Letter Generator - Quick Start

## 🚀 Quick Setup (5 minutes)

### 1. Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your API keys
python main.py
```

### 2. Frontend Setup (in new terminal)
```bash
cd frontend
npm install
npm run dev
```

### 3. Open Browser
Go to http://localhost:5173

## 📋 Required API Keys

1. **Groq API** (Free, no card required)
   - Get at: https://console.groq.com
   - Model: Llama-3-90B-Chat

2. **Tavily API** (Free)
   - Get at: https://tavily.com
   - For company research

## 🎯 Usage Flow

1. Paste your CV (text format)
2. Enter job description
3. (Optional) Add company name & job title
4. Click "Generate"
5. Get personalized cover letter
6. Refine with feedback if needed
7. Copy or download

## 🎨 Features

- ✨ Animated glowing background with grid
- 📝 Word-by-word reveal in hero text
- 🤖 AI-powered personalization
- ⚡ Fast generation (10-20 seconds)
- 📊 Match score calculation
- ✏️ Iterative refinement
- 🎯 Company research integration

## 📁 Project Structure

```
├── backend/
│   ├── app/
│   │   ├── agents/
│   │   ├── tools/
│   │   ├── utils/
│   │   └── config.py
│   ├── main.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   └── App.jsx
│   └── package.json
└── README.md
```

## 🔧 Troubleshooting

### CORS Error
- Check both servers running
- Verify backend CORS settings

### API Key Error
- Verify keys in `.env`
- Check API quotas
- Ensure internet connection

### Generation Timeout
- Normal: 10-30 seconds
- Check logs for errors
- Verify Groq API access

## 📚 Full Documentation

See `backend/README.md` and `frontend/README.md` for detailed docs.

## 🎓 Tech Stack

- **FastAPI** + **Uvicorn**
- **LangChain** + **LangGraph**
- **Groq LLM** (Llama 3)
- **Tavily Search**
- **React 18** + **Vite**
- **Tailwind CSS** + **Framer Motion**

---

**Happy cover letter writing! 🎉**
