"""Main FastAPI application for Cover Letter Generator Agent."""
import time
import logging
from fastapi import FastAPI, HTTPException, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager

from app.config import settings
from app.schemas import (
    CoverLetterGenerateRequest,
    CoverLetterResponse,
    RefinementRequest,
    AnalysisResponse
)
from app.agents.cover_letter_agent import cover_letter_agent
from app.utils.parsers import extract_cv_info, extract_job_requirements, calculate_match_score

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Manage application lifecycle."""
    logger.info("Application startup")
    yield
    logger.info("Application shutdown")


# Initialize FastAPI app
app = FastAPI(
    title=settings.app_name,
    version=settings.app_version,
    description="AI-powered Cover Letter Generator using LangChain and Groq",
    lifespan=lifespan
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint."""
    return {
        "status": "healthy",
        "version": settings.app_version,
        "app_name": settings.app_name
    }


# Analysis endpoint
@app.post("/api/analyze")
async def analyze_cv_and_job(request: CoverLetterGenerateRequest) -> AnalysisResponse:
    """
    Analyze CV against job description.
    
    Args:
        request: Contains CV and job description
        
    Returns:
        Analysis results with match score
    """
    try:
        cv_info = extract_cv_info(request.cv_text)
        job_reqs = extract_job_requirements(request.job_description)
        match_score = calculate_match_score(cv_info, job_reqs)
        
        return AnalysisResponse(
            match_score=match_score,
            cv_skills=cv_info.get("skills", [])[:10],
            required_skills=job_reqs.get("required_skills", [])[:10],
            years_of_experience=cv_info.get("years_of_experience")
        )
    except Exception as e:
        logger.error(f"Error analyzing CV: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")


# Main cover letter generation endpoint
@app.post("/api/generate")
async def generate_cover_letter(request: CoverLetterGenerateRequest) -> CoverLetterResponse:
    """
    Generate a personalized cover letter.
    
    Args:
        request: Contains CV, job description, company name, and job title
        
    Returns:
        Generated cover letter and analysis
    """
    try:
        start_time = time.time()
        
        # Validate inputs
        if not request.cv_text.strip():
            raise HTTPException(status_code=400, detail="CV text cannot be empty")
        if not request.job_description.strip():
            raise HTTPException(status_code=400, detail="Job description cannot be empty")
        
        # Generate cover letter
        cover_letter = await cover_letter_agent.generate_cover_letter(
            cv_text=request.cv_text,
            job_description=request.job_description,
            company_name=request.company_name,
            job_title=request.job_title
        )
        
        # Get analysis
        cv_info = extract_cv_info(request.cv_text)
        job_reqs = extract_job_requirements(request.job_description)
        match_score = calculate_match_score(cv_info, job_reqs)
        
        # Extract key highlights
        key_highlights = cv_info.get("skills", [])[:5]
        
        generation_time_ms = (time.time() - start_time) * 1000
        
        logger.info(f"Cover letter generated in {generation_time_ms:.2f}ms")
        
        return CoverLetterResponse(
            cover_letter=cover_letter,
            match_score=match_score,
            key_highlights=key_highlights,
            generation_time_ms=generation_time_ms
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error generating cover letter: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Generation failed: {str(e)}")


# Refinement endpoint
@app.post("/api/refine")
async def refine_cover_letter(request: RefinementRequest) -> JSONResponse:
    """
    Refine an existing cover letter based on feedback.
    
    Args:
        request: Contains original cover letter and feedback
        
    Returns:
        Refined cover letter
    """
    try:
        refined = await cover_letter_agent.refine_cover_letter(
            cover_letter=request.cover_letter,
            feedback=request.feedback
        )
        
        return JSONResponse({
            "cover_letter": refined,
            "status": "refined"
        })
    except Exception as e:
        logger.error(f"Error refining cover letter: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Refinement failed: {str(e)}")


# File upload endpoint
@app.post("/api/upload-cv")
async def upload_cv(file: UploadFile = File(...)) -> JSONResponse:
    """
    Upload and parse CV file.
    
    Args:
        file: CV file (PDF, DOCX, or TXT)
        
    Returns:
        Extracted CV text
    """
    try:
        contents = await file.read()
        
        # For now, support only text files
        if file.filename.endswith('.txt'):
            cv_text = contents.decode('utf-8')
        else:
            raise HTTPException(
                status_code=400,
                detail="Only .txt files are supported. Please convert your CV to plain text."
            )
        
        return JSONResponse({
            "cv_text": cv_text,
            "filename": file.filename,
            "status": "uploaded"
        })
    except Exception as e:
        logger.error(f"Error uploading CV: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.debug
    )
