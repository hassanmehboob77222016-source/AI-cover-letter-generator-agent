# Docker Setup Guide

## Quick Docker Start

### Prerequisites
- Docker & Docker Compose installed
- API keys set in `.env` file

### Setup `.env` File
```bash
cp backend/.env.example backend/.env
# Edit backend/.env with your API keys
cat > .env << EOF
GROQ_API_KEY=your_groq_api_key
TAVILY_API_KEY=your_tavily_api_key
EOF
```

### Run with Docker Compose
```bash
# Start both services
docker-compose up

# Run in background
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Access Services
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/docs

## Building Individual Images

### Backend Image
```bash
cd backend
docker build -t cover-letter-backend .
docker run -p 8000:8000 \
  -e GROQ_API_KEY=your_key \
  -e TAVILY_API_KEY=your_key \
  cover-letter-backend
```

### Frontend Image
```bash
cd frontend
docker build -t cover-letter-frontend .
docker run -p 5173:5173 cover-letter-frontend
```

## Production Deployment

### Build for Production
```bash
# Backend
docker build -f backend/Dockerfile -t cover-letter-backend:latest backend/

# Frontend
docker build -f frontend/Dockerfile -t cover-letter-frontend:latest frontend/
```

### Push to Registry
```bash
docker tag cover-letter-backend:latest your-registry/cover-letter-backend:latest
docker push your-registry/cover-letter-backend:latest

docker tag cover-letter-frontend:latest your-registry/cover-letter-frontend:latest
docker push your-registry/cover-letter-frontend:latest
```

### Environment Variables for Production
- Set in `.env` or container env vars
- Never hardcode secrets
- Use secret management (Docker Secrets, Kubernetes Secrets)

## Troubleshooting

### Port Already in Use
```bash
# Change port in docker-compose.yml
# Or kill existing process
lsof -i :8000  # Find process on port 8000
kill -9 <PID>
```

### API Connection Issues
- Check CORS settings in backend
- Verify API keys are set correctly
- Check container logs: `docker-compose logs backend`

### Volume/File Issues
- Ensure paths in docker-compose.yml are correct
- Check permissions on mounted volumes

---

See README.md for more documentation.
