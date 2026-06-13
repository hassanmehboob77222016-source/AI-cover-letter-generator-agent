# Cover Letter Generator Agent

An AI-powered application that generates personalized cover letters by reading your CV and job description. Built with FastAPI, LangChain, LangGraph, and Groq's free-tier Llama 3 LLM.

## Features

- 🚀 **Instant Generation**: Generate customized cover letters in seconds
- 🤖 **AI-Powered**: Uses Groq's Llama 3 via LangChain for intelligent writing
- 🔍 **Smart Analysis**: Matches CV skills with job requirements
- 🌐 **Web Interface**: Beautiful animated UI with gradient effects and glowing elements
- ✏️ **Refinement**: Iterate on generated cover letters with feedback
- 🔗 **Company Research**: Integrates Tavily search for company/role insights

## Tech Stack

### Backend
- **Framework**: FastAPI
- **LLM**: Groq (Llama 3-90B, Free Tier)
- **Agent Framework**: LangChain + LangGraph
- **Search**: Tavily API
- **Language**: Python 3.8+

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **HTTP Client**: Axios

## Prerequisites

- Python 3.8+
- Node.js 16+
- Groq API Key (free at https://console.groq.com)
- Tavily API Key (free at https://tavily.com)

## Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Configure environment variables:
```bash
cp .env.example .env
# Edit .env and add your API keys
```

5. Run the server:
```bash
python main.py
# Or use uvicorn directly:
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Server will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

Frontend will be available at `http://localhost:5173`

## Usage

1. **Start Backend**: Run the FastAPI server
2. **Start Frontend**: Run the React development server
3. **Open Browser**: Navigate to `http://localhost:5173`
4. **Upload CV**: Paste or upload your CV
5. **Add Job Description**: Enter or paste the job posting
6. **Generate**: Click to generate your personalized cover letter
7. **Refine**: Use feedback feature to improve the letter

## API Endpoints

### Health Check
- `GET /health` - Check API status

### Analysis
- `POST /api/analyze` - Analyze CV vs job requirements
  - Request: `{ cv_text, job_description }`
  - Response: Match score and skill analysis

### Generation
- `POST /api/generate` - Generate cover letter
  - Request: `{ cv_text, job_description, company_name?, job_title? }`
  - Response: Generated letter with match score

### Refinement
- `POST /api/refine` - Refine existing letter
  - Request: `{ cover_letter, feedback }`
  - Response: Refined cover letter

### File Upload
- `POST /api/upload-cv` - Upload CV file
  - Supported formats: `.txt`
  - Response: Extracted CV text

## Configuration

### Environment Variables (.env)

```
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
FASTAPI_ENV=development
DEBUG=True
```

### Backend Config (app/config.py)

- `groq_model`: Model to use (default: llama-3-90b-chat)
- `cors_origins`: Allowed frontend origins
- `debug`: Enable debug mode

## Project Structure

```
cover-letter-creator/
├── backend/
│   ├── app/
│   │   ├── agents/          # LangChain agents
│   │   ├── tools/           # Search tools
│   │   ├── utils/           # Parsing utilities
│   │   ├── config.py        # Configuration
│   │   └── schemas.py       # Pydantic models
│   ├── main.py              # FastAPI app
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── utils/           # API client
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── README.md
```

## Key Features Explained

### Smart CV Analysis
- Extracts skills, experience, and education from CV
- Matches CV skills with job requirements
- Calculates compatibility score

### Intelligent Generation
- Uses Groq's Llama 3 for high-quality writing
- Incorporates company research (Tavily)
- Personalizes based on job title and company
- Follows professional cover letter format

### Beautiful UI
- Animated gradient text with word-by-word reveal
- Floating glowing orbs background
- Grid pattern overlay
- Glass morphism design
- Smooth transitions and loading states

## Troubleshooting

### CORS Errors
- Ensure backend CORS settings match frontend URL
- Check if both servers are running

### API Key Issues
- Verify API keys are correct in `.env`
- Check API key quotas and limits

### Generation Timeout
- LLM generation might take 10-30 seconds
- Check internet connection
- Verify Groq API is accessible

## Future Enhancements

- [ ] Support for PDF/DOCX file uploads
- [ ] Multiple template styles
- [ ] Cover letter history/versioning
- [ ] Batch generation
- [ ] LinkedIn integration
- [ ] Email sending
- [ ] Database storage

## License

MIT License - See LICENSE file for details

## Support

For issues, questions, or suggestions:
1. Check the troubleshooting section
2. Review API documentation
3. Check backend logs for errors
4. Verify environment configuration

---

**Built with ❤️ using FastAPI, LangChain, LangGraph, and Groq AI**
