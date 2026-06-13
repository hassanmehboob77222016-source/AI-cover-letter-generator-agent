# 🔧 Troubleshooting Guide

## Common Issues & Solutions

### 🔴 Installation Issues

#### Issue: `pip: command not found`
**Problem**: Python pip is not installed or not in PATH

**Solutions**:
```bash
# Check Python installation
python --version
python3 --version

# Reinstall pip
python -m pip install --upgrade pip

# Try using python3 instead
python3 -m pip install -r requirements.txt
```

#### Issue: `No module named venv`
**Problem**: Virtual environment module not available

**Solutions**:
```bash
# Linux/Mac
python -m venv venv

# Windows with Python 3.8+
py -m venv venv

# If still fails, upgrade Python
```

#### Issue: `npm: command not found`
**Problem**: Node.js is not installed

**Solution**:
1. Download from: https://nodejs.org/
2. Install LTS version (recommended)
3. Restart terminal/VS Code
4. Verify: `node --version` and `npm --version`

---

### 🔴 Configuration Issues

#### Issue: `GROQ_API_KEY not found` or similar error
**Problem**: Missing or incorrect API keys

**Solutions**:
1. Get Groq API key:
   - Go to https://console.groq.com
   - Sign up → Create API key
   - Copy the full key

2. Get Tavily API key:
   - Go to https://tavily.com
   - Sign up → Create API key
   - Copy the full key

3. Create/edit `backend/.env`:
   ```
   GROQ_API_KEY=gsk_xxxxxxxxxxxxxxxxxxxx
   TAVILY_API_KEY=tvly_xxxxxxxxxxxxxxxxxxxx
   FASTAPI_ENV=development
   DEBUG=True
   ```

4. **Important**: 
   - No quotes around keys
   - No spaces before/after `=`
   - Restart backend after changes

#### Issue: `.env.example` not found
**Solution**:
```bash
# Create manually
cat > backend/.env << EOF
GROQ_API_KEY=your_key_here
TAVILY_API_KEY=your_key_here
FASTAPI_ENV=development
DEBUG=True
EOF
```

---

### 🔴 Server Connection Issues

#### Issue: `Failed to connect to server` or connection refused
**Problem**: Backend server not running

**Solutions**:
1. Check backend is running:
   - Terminal should show: `INFO: Uvicorn running on http://0.0.0.0:8000`
   - If not, run: `python main.py` in backend directory

2. Verify it's actually running:
   ```bash
   # In another terminal
   curl http://localhost:8000/health
   # Should return: {"status":"healthy",...}
   ```

3. Try accessing API docs:
   - http://localhost:8000/docs
   - If shows Swagger UI, backend is working

#### Issue: `Port 8000 already in use`
**Problem**: Something else is using port 8000

**Solutions**:
```bash
# Windows - Find process using port 8000
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux - Find process
lsof -i :8000
kill -9 <PID>

# Or use different port
uvicorn main:app --port 8001
```

#### Issue: Frontend shows blank page or loading indefinitely
**Problem**: Frontend can't connect to backend

**Solutions**:
1. Verify backend is running on http://localhost:8000
2. Check browser console (F12) for errors
3. Verify CORS settings allow frontend URL
4. Try clearing browser cache: Ctrl+Shift+Delete
5. Check frontend .env.local has correct API URL

---

### 🔴 API Key / Authentication Issues

#### Issue: `Invalid API key` from Groq
**Problem**: API key is incorrect, expired, or has no credits

**Solutions**:
1. Verify key in `backend/.env` is correct (copy-paste carefully)
2. Test key directly with Groq:
   ```bash
   curl -X POST https://api.groq.com/openai/v1/chat/completions \
     -H "Authorization: Bearer YOUR_KEY" \
     -H "Content-Type: application/json" \
     -d '{"model": "llama-3-90b-chat", "messages": [{"role": "user", "content": "hello"}]}'
   ```
3. Check API key has not been revoked
4. Sign in to console.groq.com to verify

#### Issue: Tavily API errors
**Problem**: Tavily API key invalid or service unavailable

**Solutions**:
1. Verify API key in `.env`
2. Check Tavily service status: https://tavily.com
3. Test key with:
   ```python
   from tavily import Client
   client = Client(api_key="YOUR_KEY")
   result = client.search("test")
   ```

---

### 🔴 Generation Issues

#### Issue: Generation takes too long or times out
**Problem**: LLM is taking too long to respond

**Typical Times**:
- First generation: ~15-30 seconds
- Subsequent: ~10-20 seconds
- Tavily search: +2-3 seconds

**Solutions**:
1. Wait longer (might just be slow)
2. Check internet connection
3. Check backend logs for errors
4. Verify API keys work
5. Try simpler CV/job description first

#### Issue: `Error generating cover letter`
**Problem**: Generation failed for unknown reason

**Solutions**:
1. Check backend logs (terminal where you ran python main.py)
2. Look for error message in browser console (F12)
3. Try with simpler test CV and job description
4. Verify both CV and job description are not empty
5. Check backend is still running

#### Issue: Cover letter is too long/short or low quality
**Problem**: LLM generation isn't ideal

**Solutions**:
1. Use the "Refine" feature with specific feedback:
   - "Make it more concise"
   - "Add more about achievements"
   - "Focus on technical skills"
2. Try different CV wording
3. Check if company name/job title improve results

---

### 🔴 Frontend Issues

#### Issue: Animations not working or laggy
**Problem**: GPU acceleration not available or performance issue

**Solutions**:
1. Update browser: Chrome, Firefox, Edge to latest
2. Check hardware acceleration enabled:
   - Chrome: Settings → Advanced → System → toggle GPU
3. Disable some animations in `src/index.css`
4. Try a different browser
5. Check CPU/RAM usage

#### Issue: Text doesn't wrap properly or looks cut off
**Problem**: CSS/Tailwind issue

**Solutions**:
1. Clear browser cache: Ctrl+Shift+Delete
2. Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)
3. Check screen resolution
4. Try different browser

#### Issue: Can't copy or download cover letter
**Problem**: JavaScript clipboard or file API issue

**Solutions**:
1. Check browser console (F12) for errors
2. Ensure page loaded completely
3. Try different browser (some have restrictions)
4. Manually copy from text area
5. Try in Chrome/Firefox (most compatible)

---

### 🔴 Data Issues

#### Issue: `Empty CV text` or `Job description empty` error
**Problem**: Form validation failing

**Solutions**:
1. Make sure you pasted content (not just spaces)
2. Copy directly from source (avoid formatting)
3. Try uploading file instead (for CV)
4. Paste in notepad first, then copy again
5. Check for hidden characters

#### Issue: CV parsing seems to miss information
**Problem**: Parser regex patterns might not match format

**Solutions**:
1. Reformat CV in simpler format:
   - Remove special formatting
   - Use clear headers: "SKILLS:", "EXPERIENCE:"
   - Use simple bullet points: "- Skill Name"

2. Example better format:
   ```
   PROFESSIONAL SUMMARY
   Senior engineer with 5 years of experience.

   SKILLS
   - Python
   - JavaScript
   - React

   EXPERIENCE
   Senior Developer at Google (2020-2024)
   - Led technical initiatives
   ```

---

### 🔴 Docker Issues

#### Issue: `Docker: command not found`
**Problem**: Docker not installed

**Solution**:
1. Install Docker Desktop from https://www.docker.com/products/docker-desktop
2. Restart computer
3. Verify: `docker --version`

#### Issue: `Port is already allocated`
**Problem**: Docker can't use required ports

**Solutions**:
```bash
# Change ports in docker-compose.yml:
# Change "8000:8000" to "8001:8000"
# Change "5173:5173" to "5174:5173"

# Or stop conflicting containers
docker stop $(docker ps -q)
```

#### Issue: Docker container exits immediately
**Problem**: Missing environment variables

**Solution**:
```bash
# Make sure .env file exists in backend/
cp backend/.env.example backend/.env
# Edit with your API keys
docker-compose up
```

---

### 🔴 Browser/Network Issues

#### Issue: CORS error: "Access to XMLHttpRequest blocked"
**Problem**: Frontend and backend CORS mismatch

**Solutions**:
1. Ensure backend running at http://localhost:8000
2. Check CORS is configured in backend/app/config.py
3. Verify frontend at http://localhost:5173 is in allowed origins
4. Try in incognito window
5. Clear browser cache

#### Issue: `Mixed Content Error`
**Problem**: HTTPS frontend trying to access HTTP backend

**Solution**: Use HTTPS for both or HTTP for both (dev uses HTTP)

#### Issue: Page keeps loading/never completes
**Problem**: Network or API issue

**Solutions**:
1. Open browser console (F12) → Network tab
2. Look for failed requests
3. Check backend is responding
4. Try refreshing page
5. Restart both frontend and backend

---

### 🔴 Performance Issues

#### Issue: Application is very slow
**Problem**: Multiple possible causes

**Checklist**:
- [ ] Is backend still running? (should see logs)
- [ ] Is internet connection stable?
- [ ] Are API keys working? (test manually)
- [ ] Is CPU usage high?
- [ ] Is RAM full?
- [ ] Try with simpler CV/job?
- [ ] First generation takes longer (~30s)

**Solutions**:
1. Close other applications
2. Restart both servers
3. Check system resources
4. Try different network
5. Check internet speed: https://speedtest.net

---

### 🔴 Module/Package Issues

#### Issue: `ModuleNotFoundError: No module named 'langchain'`
**Problem**: Package not installed

**Solutions**:
```bash
# Make sure venv is activated
source venv/bin/activate  # or venv\Scripts\activate on Windows

# Reinstall all packages
pip install -r requirements.txt

# Or individual package
pip install langchain
```

#### Issue: `npm ERR! Missing peer dependency`
**Problem**: Dependency conflict

**Solutions**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json  # or on Windows: rmdir node_modules, del package-lock.json
npm install

# Or force installation
npm install --legacy-peer-deps
```

---

### 🔴 File/Permission Issues

#### Issue: `Permission denied` error
**Problem**: File permissions issue

**Solutions**:
```bash
# Linux/Mac
chmod +x backend/main.py

# Or run with explicit Python
python backend/main.py
```

#### Issue: `Cannot find file` or similar
**Problem**: Wrong working directory

**Solutions**:
```bash
# Make sure you're in project root
cd "e:\Agentic Ai\Cover letter creater"

# Check you're in right place
pwd  # or 'cd' on Windows to see current location

# Then navigate to backend/frontend properly
cd backend
cd ../frontend
```

---

## 🆘 When Nothing Works

### Step 1: Gather Information
```bash
# Python info
python --version
pip list | grep -E "fastapi|langchain|groq"

# Node info
node --version
npm --version
npm list | grep -E "react|vite"

# Check processes
# Windows: tasklist | find "python"
# Mac/Linux: ps aux | grep python
```

### Step 2: Check Logs
```bash
# Backend logs (watch the terminal where you ran: python main.py)
# Frontend logs (watch terminal where you ran: npm run dev)
# Browser logs (Press F12 → Console)
```

### Step 3: Nuclear Option
```bash
# Start fresh
cd backend
rm -rf venv
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python main.py

# In another terminal:
cd frontend
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### Step 4: Ask for Help
When seeking help, provide:
1. Error message (exact text)
2. What you did right before error
3. Operating system and Python/Node versions
4. Screenshot of error
5. Backend/frontend logs
6. `.env` file (without API keys)

---

## 📞 Support Resources

### Official Docs
- FastAPI: https://fastapi.tiangolo.com/
- LangChain: https://python.langchain.com/
- React: https://react.dev/
- Groq: https://console.groq.com/docs

### API Status
- Groq: https://status.groq.com/
- Tavily: https://tavily.com/

### Community Help
- Stack Overflow: Tag your question appropriately
- GitHub Discussions: Check project discussions
- Discord Communities: AI/Web dev communities

---

## ✅ Verification Checklist

Use this to verify everything is working:

- [ ] Python 3.8+ installed: `python --version`
- [ ] Node.js 16+ installed: `node --version`
- [ ] Backend venv created: `venv` folder exists
- [ ] Backend packages installed: `pip freeze | grep fastapi`
- [ ] Frontend packages installed: `node_modules` folder exists
- [ ] `.env` file created with API keys
- [ ] Groq API key works: Test on console.groq.com
- [ ] Tavily API key valid: Check tavily.com dashboard
- [ ] Backend runs: `python main.py` shows Uvicorn running
- [ ] Health check works: `curl http://localhost:8000/health`
- [ ] API docs accessible: http://localhost:8000/docs
- [ ] Frontend runs: `npm run dev` shows Vite running
- [ ] Frontend accessible: http://localhost:5173 loads
- [ ] Can submit CV form
- [ ] Can submit job form
- [ ] Generation completes (wait 15-30 seconds)
- [ ] Cover letter displays
- [ ] Can copy letter
- [ ] Can download letter
- [ ] Can refine letter

---

**If you've gone through this entire guide and still have issues, note all errors and provide them when asking for help!**

Good luck! 🚀
