# Setup & Installation Guide

## Project Overview

**Cover Letter Generator Agent** is a full-stack AI application that generates personalized cover letters by analyzing your CV and matching it with job descriptions. It combines modern frontend animations with powerful AI backend processing.

### Architecture
```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React + Vite)                  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ • Animated Background (Glowing Orbs + Grid)         │  │
│  │ • Word-by-Word Text Reveal Animation                │  │
│  │ • Multi-step Form Workflow                           │  │
│  │ • Real-time Results Display                          │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────┬───────────────────────────────────────────┘
                   │ HTTP (axios)
┌──────────────────▼───────────────────────────────────────────┐
│              Backend (FastAPI + LangChain)                   │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ CoverLetterAgent (LangChain + LangGraph)            │  │
│  │  ├─ CV Parser & Job Extractor                       │  │
│  │  ├─ Skill Matcher                                    │  │
│  │  ├─ LLM Generator (Groq Llama-3)                    │  │
│  │  └─ Refinement Engine                               │  │
│  └──────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────────────────────────────┐  │
│  │ External Services                                    │  │
│  │  ├─ Groq API (LLM) - Free Tier                      │  │
│  │  └─ Tavily API (Search) - Free Tier                 │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## Prerequisites

### System Requirements
- **OS**: Windows, macOS, Linux
- **RAM**: 4GB minimum (8GB recommended)
- **Disk**: 2GB free space

### Software
- **Python**: 3.8 or higher
- **Node.js**: 16 or higher
- **Git**: (optional, for version control)

### API Keys (Free Tier)
1. **Groq API** - Get at https://console.groq.com
   - Click "Get Started" → No credit card required
   - Create API key → Copy to `.env`

2. **Tavily API** - Get at https://tavily.com
   - Sign up → Create API key
   - Copy to `.env`

## Step-by-Step Installation

### Step 1: Clone/Download Project
```bash
# If you have the project folder already, navigate to it
cd "e:\Agentic Ai\Cover letter creater"
```

### Step 2: Backend Setup (Terminal Window 1)

#### 2a. Create Virtual Environment
```bash
cd backend
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

You should see `(venv)` in your terminal prompt.

#### 2b. Install Dependencies
```bash
pip install -r requirements.txt
```

This installs:
- FastAPI & Uvicorn
- LangChain & LangGraph
- Groq integration
- Tavily search client
- All other required packages

#### 2c. Configure Environment Variables
```bash
# Copy example to actual env file
cp .env.example .env
# Or on Windows:
copy .env.example .env
```

Now edit `.env` with your API keys:
```
GROQ_API_KEY=your_groq_api_key_here
TAVILY_API_KEY=your_tavily_api_key_here
FASTAPI_ENV=development
DEBUG=True
```

#### 2d. Run Backend Server
```bash
python main.py
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000
```

Test the server:
- Visit http://localhost:8000/health
- Visit http://localhost:8000/docs (API documentation)

**Leave this terminal running!**

### Step 3: Frontend Setup (Terminal Window 2 - NEW)

#### 3a. Navigate to Frontend
```bash
cd frontend
# From project root: cd frontend
```

#### 3b. Install Dependencies
```bash
npm install
```

This installs React, Vite, Tailwind, Framer Motion, and all frontend dependencies.

#### 3c. Start Development Server
```bash
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

**Leave this terminal running!**

### Step 4: Open Application

1. Open your browser
2. Go to: **http://localhost:5173**
3. You should see the animated Cover Letter Generator interface

## Usage Walkthrough

### First Run
1. **Upload CV**: Paste your resume/CV text
2. **Add Job Details**:
   - Job Description (required)
   - Company Name (optional)
   - Job Title (optional)
3. **Generate**: Click "Generate Cover Letter"
4. **Review**: Wait 10-20 seconds for AI to generate
5. **Refine**: Use feedback to improve if needed
6. **Export**: Copy or download your letter

### Features You'll See
- ✨ Animated glowing orbs background
- 🎯 Gradient text with word-by-word reveal
- 📊 Match score calculation
- 🤖 AI personalization based on your CV
- ✏️ Refinement with feedback
- 📋 Copy to clipboard
- ⬇️ Download as text file

## Project Structure

```
Cover letter creater/
│
├── backend/                          # Python FastAPI Server
│   ├── app/
│   │   ├── agents/
│   │   │   └── cover_letter_agent.py   # Main AI Agent
│   │   ├── tools/
│   │   │   └── search.py              # Tavily Integration
│   │   ├── utils/
│   │   │   └── parsers.py             # CV/Job Parsing
│   │   ├── __init__.py
│   │   ├── config.py                  # Settings
│   │   └── schemas.py                 # Data Models
│   ├── main.py                        # FastAPI App Entry
│   ├── requirements.txt               # Dependencies
│   ├── .env.example                   # Example Config
│   ├── Dockerfile                     # Docker Config
│   └── README.md
│
├── frontend/                          # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── AnimatedBackground.jsx   # Background Effects
│   │   │   ├── Header.jsx               # Hero Section
│   │   │   ├── CVUploadForm.jsx         # CV Input
│   │   │   ├── JobDescriptionForm.jsx   # Job Details
│   │   │   ├── CoverLetterDisplay.jsx   # Results Display
│   │   │   └── RevealText.jsx           # Text Animation
│   │   ├── utils/
│   │   │   └── api.js                 # API Client
│   │   ├── App.jsx                    # Main Component
│   │   ├── main.jsx                   # React Entry
│   │   └── index.css                  # Global Styles
│   ├── package.json                   # Dependencies
│   ├── vite.config.js                 # Vite Config
│   ├── tailwind.config.js             # Tailwind Config
│   ├── index.html                     # HTML Template
│   ├── Dockerfile                     # Docker Config
│   └── README.md
│
├── docker-compose.yml                 # Docker Orchestration
├── .gitignore                         # Git Config
├── copilot-instructions.md            # Copilot Guide
├── README.md                          # Main Documentation
├── QUICKSTART.md                      # Quick Setup
├── DOCKER.md                          # Docker Guide
└── SETUP_GUIDE.md                     # This File
```

## API Endpoints Reference

### Health Check
```
GET /health
```
Returns server status.

### Analyze CV vs Job
```
POST /api/analyze
Content-Type: application/json

{
  "cv_text": "...",
  "job_description": "..."
}
```

### Generate Cover Letter
```
POST /api/generate
Content-Type: application/json

{
  "cv_text": "...",
  "job_description": "...",
  "company_name": "...",
  "job_title": "..."
}
```

### Refine Cover Letter
```
POST /api/refine
Content-Type: application/json

{
  "cover_letter": "...",
  "feedback": "..."
}
```

## Environment Variables

### Backend (.env)
```
GROQ_API_KEY=                    # Your Groq API key
TAVILY_API_KEY=                  # Your Tavily API key
FASTAPI_ENV=development          # development or production
DEBUG=True                        # Enable debug mode
```

### Frontend (optional)
Create `frontend/.env.local`:
```
VITE_API_URL=http://localhost:8000
```

## Common Issues & Solutions

### Issue: "Module not found" error in backend
**Solution:**
```bash
# Make sure venv is activated
source venv/bin/activate  # or venv\Scripts\activate on Windows
pip install -r requirements.txt
```

### Issue: "npm: command not found"
**Solution:**
- Install Node.js from https://nodejs.org/
- Restart terminal/VS Code
- Verify: `node --version` and `npm --version`

### Issue: CORS error in browser console
**Solution:**
- Ensure backend is running on http://localhost:8000
- Check that frontend is on http://localhost:5173
- Verify backend started successfully

### Issue: API Key errors
**Solution:**
1. Get API keys from:
   - Groq: https://console.groq.com
   - Tavily: https://tavily.com
2. Put keys in `backend/.env`
3. Restart backend server
4. Verify keys have no extra spaces

### Issue: Generation is very slow
**Solution:**
- First generation takes longer (~30 seconds)
- Check internet connection
- Verify API keys are working
- Check backend logs for errors

### Issue: Text area pastes are not being recognized
**Solution:**
- Copy directly (Ctrl+C)
- Paste directly (Ctrl+V)
- Don't use middle-click paste on Linux
- Try a different browser

## Performance Tips

1. **Groq API**: Very fast LLM (free tier is plenty for testing)
2. **Tavily Search**: Optional but adds 2-3 seconds for research
3. **Frontend Animations**: Hardware-accelerated (GPU)
4. **Total Time**: Typically 10-20 seconds for full generation

## Deployment Options

### Local Development
```bash
# Already set up! Just run:
# Terminal 1:
cd backend && python main.py

# Terminal 2:
cd frontend && npm run dev
```

### Docker Deployment
```bash
docker-compose up
# Access at http://localhost:5173
```

### Cloud Deployment
- Backend: Deploy to Render, Railway, Heroku, AWS
- Frontend: Deploy to Vercel, Netlify, AWS S3

See `DOCKER.md` for cloud deployment instructions.

## Next Steps

1. ✅ Complete installation above
2. 📝 Create your first cover letter
3. 🔧 Explore API endpoints (http://localhost:8000/docs)
4. 📚 Read `backend/README.md` for API details
5. 🎨 Read `frontend/README.md` for UI customization
6. 🚀 Deploy to cloud (see `DOCKER.md`)

## Getting Help

### Check Logs
```bash
# Backend logs
# Watch terminal where you ran: python main.py

# Frontend logs
# Watch terminal where you ran: npm run dev

# Browser console
# Press F12 → Console tab in browser
```

### Verify Setup
```bash
# Backend running?
curl http://localhost:8000/health

# Frontend running?
# Check http://localhost:5173 in browser

# APIs working?
curl http://localhost:8000/docs
```

### Troubleshooting Checklist
- [ ] Python 3.8+ installed: `python --version`
- [ ] Node.js 16+ installed: `node --version`
- [ ] Backend venv activated: `(venv)` in prompt
- [ ] Backend dependencies installed: `pip freeze | grep fastapi`
- [ ] Frontend dependencies installed: `node_modules` folder exists
- [ ] `.env` file created with API keys
- [ ] Both servers running in separate terminals
- [ ] Port 8000 not in use (backend)
- [ ] Port 5173 not in use (frontend)

## File Descriptions

### Key Backend Files
- `main.py`: FastAPI application with endpoints
- `app/agents/cover_letter_agent.py`: AI agent using LangChain
- `app/tools/search.py`: Tavily integration for research
- `app/utils/parsers.py`: CV and job parsing logic
- `app/schemas.py`: Request/response data models
- `app/config.py`: Configuration and settings

### Key Frontend Files
- `src/App.jsx`: Main React component with workflow
- `src/components/AnimatedBackground.jsx`: Visual effects
- `src/components/Header.jsx`: Hero section with animations
- `src/components/CVUploadForm.jsx`: CV input interface
- `src/components/JobDescriptionForm.jsx`: Job details form
- `src/components/CoverLetterDisplay.jsx`: Results display
- `src/utils/api.js`: API client wrapper
- `src/index.css`: Global styles and animations

## Documentation Links

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [LangChain Docs](https://python.langchain.com/)
- [React Docs](https://react.dev/)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [Tailwind CSS Docs](https://tailwindcss.com/)

## Support & Feedback

- Check all README files in the project
- Review error messages carefully
- Check internet connection
- Verify API keys
- Look at browser console (F12)
- Check terminal logs

---

**You're all set! Happy cover letter writing! 🎉**

For quick start: See `QUICKSTART.md`
For Docker setup: See `DOCKER.md`
For detailed docs: See `README.md`
