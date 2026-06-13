# Backend Configuration

## Environment Setup

Create a `.env` file in the backend directory with:

```
GROQ_API_KEY=your_api_key_here
TAVILY_API_KEY=your_api_key_here
FASTAPI_ENV=development
DEBUG=True
```

## Dependencies

Core dependencies:
- `fastapi` - Web framework
- `uvicorn` - ASGI server
- `langchain` - Agent framework
- `langchain-groq` - Groq integration
- `langgraph` - Graph-based agent orchestration
- `tavily-python` - Search tool
- `pydantic` - Data validation

## Running the Backend

### Development Mode
```bash
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### Production Mode
```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

## API Documentation

Once running, visit:
- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc

## Architecture

### Agents (LangChain + LangGraph)
- `CoverLetterAgent`: Main agent for generation and refinement
- Orchestrates CV analysis, job matching, and writing

### Tools
- `search_company_info()`: Research company using Tavily
- `search_role_details()`: Get role-specific information

### Utilities
- `extract_cv_info()`: Parse CV text
- `extract_job_requirements()`: Parse job description
- `calculate_match_score()`: Compare CV vs job

## Groq API Details

- **Model**: Llama-3-90B-Chat
- **Tier**: Free (no credit card required)
- **Rate Limits**: Check console.groq.com
- **Speed**: ~100 tokens/second

## Tavily Search API

- **Tier**: Free
- **Results**: Up to 5 per query
- **Features**: Web search, company research, trend analysis

## Error Handling

All endpoints return appropriate HTTP status codes:
- `200`: Success
- `400`: Bad request (invalid input)
- `500`: Server error

## Performance Tips

1. Groq API calls are fast (< 5 seconds typically)
2. Tavily searches add 2-3 seconds
3. Total generation usually completes in 10-20 seconds
4. Results are not cached (each request is independent)

---
See main README.md for full project documentation.
