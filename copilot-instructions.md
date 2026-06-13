# GitHub Copilot Instructions

This file provides guidance for GitHub Copilot when working with the Cover Letter Generator Agent project.

## Project Overview

- **Purpose**: AI-powered Cover Letter Generator
- **Backend**: Python FastAPI with LangChain/LangGraph agents
- **Frontend**: React with Framer Motion animations
- **LLM**: Groq (Llama 3) free tier
- **Search**: Tavily API

## Code Style Guidelines

### Python (Backend)
- Use type hints for all functions
- Follow PEP 8 style guide
- Use async/await for I/O operations
- Document functions with docstrings
- Use pydantic for data validation

### JavaScript/React (Frontend)
- Use functional components with hooks
- Use Framer Motion for animations
- Tailwind CSS for styling
- Prop drilling is acceptable for < 3 levels
- Use memo for expensive components

## Architecture Patterns

### Backend Structure
```
app/
├── agents/      # LangChain agents
├── tools/       # Search tools (Tavily)
├── utils/       # Parsing & helpers
├── config.py    # Settings
└── schemas.py   # Data models
```

### Frontend Structure
```
src/
├── components/  # React components
├── utils/       # API client
├── App.jsx      # Main component
└── index.css    # Global styles
```

## Common Tasks

### Adding a New API Endpoint
1. Create schema in `backend/app/schemas.py`
2. Implement logic in appropriate module
3. Add endpoint in `backend/main.py`
4. Document in docstring
5. Test with curl or Postman

### Adding a Frontend Component
1. Create in `frontend/src/components/`
2. Use Framer Motion for animations
3. Use Tailwind classes
4. Export and import in App.jsx
5. Add to appropriate step in workflow

### Modifying LLM Behavior
1. Edit system prompt in `agents/cover_letter_agent.py`
2. Adjust `temperature` or `model` in config
3. Test generation
4. Update `.env.example` if needed

## API Integration Points

- **Groq**: LLM calls for cover letter generation
- **Tavily**: Company and role research
- **FastAPI**: REST endpoints
- **React/Axios**: Frontend API calls

## Environment Variables

- `GROQ_API_KEY`: Groq LLM access
- `TAVILY_API_KEY`: Search API access
- `FASTAPI_ENV`: Environment (dev/prod)
- `DEBUG`: Debug mode toggle

## Performance Considerations

- Groq generation: ~10-20 seconds
- Tavily search: ~2-3 seconds each
- Frontend animations: GPU-accelerated
- No caching implemented (each request independent)

## Security Notes

- API keys in `.env` (never in code)
- Input validation via Pydantic
- CORS middleware configured
- No auth implemented (add if needed)

## Testing Strategy

- Manual testing with curl/Postman
- Test CV parsing with various formats
- Test error handling (empty inputs, API failures)
- Verify animations smooth at 60fps
- Check mobile responsiveness

## Common Issues & Fixes

- **CORS Errors**: Check allowed origins in config
- **API Timeouts**: Increase timeout, check API status
- **Animation Jank**: Use transform/opacity instead of width
- **CV Parsing**: Improve regex patterns in utils/parsers.py

## Next Steps / TODOs

- [ ] Add PDF/DOCX support for uploads
- [ ] Implement user authentication
- [ ] Add cover letter history/versioning
- [ ] Support multiple template styles
- [ ] Add database persistence
- [ ] Implement rate limiting
- [ ] Add email sending functionality

## Reference Files

- Main API: `backend/main.py`
- Agent Logic: `backend/app/agents/cover_letter_agent.py`
- Utilities: `backend/app/utils/parsers.py`
- Frontend App: `frontend/src/App.jsx`
- Styling: `frontend/src/index.css`

---

Last Updated: 2024
