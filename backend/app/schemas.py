"""Pydantic models for request/response validation."""
from pydantic import BaseModel, Field
from typing import Optional


class CoverLetterGenerateRequest(BaseModel):
    """Request model for generating a cover letter."""
    cv_text: str = Field(..., description="User's CV content")
    job_description: str = Field(..., description="Job description text")
    company_name: Optional[str] = Field(None, description="Company name (optional)")
    job_title: Optional[str] = Field(None, description="Job title (optional)")


class CoverLetterResponse(BaseModel):
    """Response model for generated cover letter."""
    cover_letter: str = Field(..., description="Generated cover letter")
    match_score: float = Field(..., description="Match score between CV and job (0-100)")
    key_highlights: list = Field(..., description="Key highlights highlighted in the letter")
    generation_time_ms: float = Field(..., description="Time taken to generate (milliseconds)")


class RefinementRequest(BaseModel):
    """Request model for refining a cover letter."""
    cover_letter: str = Field(..., description="Original cover letter")
    feedback: str = Field(..., description="User feedback for refinement")


class AnalysisResponse(BaseModel):
    """Response model for CV/job analysis."""
    match_score: float = Field(..., description="Match score (0-100)")
    cv_skills: list = Field(..., description="Skills found in CV")
    required_skills: list = Field(..., description="Required skills from job")
    years_of_experience: Optional[int] = Field(None, description="Years of experience")
