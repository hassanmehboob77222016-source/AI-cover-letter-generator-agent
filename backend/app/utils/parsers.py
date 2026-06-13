"""Utility functions for parsing CV and job descriptions."""
import re
from typing import Dict, List


def extract_cv_info(cv_text: str) -> Dict[str, str]:
    """
    Parse CV text and extract key information.
    
    Args:
        cv_text: Raw CV text
        
    Returns:
        Dictionary containing extracted CV information
    """
    cv_info = {
        "full_text": cv_text,
        "skills": [],
        "experience": [],
        "education": [],
    }
    
    # Extract skills (simple pattern matching)
    skills_pattern = r"(?:Skills?:|Technical Skills?:)(.*?)(?:Experience|Education|$)"
    skills_match = re.search(skills_pattern, cv_text, re.IGNORECASE | re.DOTALL)
    if skills_match:
        skills_text = skills_match.group(1)
        skills = [s.strip() for s in re.split(r'[,•\n]', skills_text) if s.strip()]
        cv_info["skills"] = skills[:20]  # Limit to 20 skills
    
    # Extract experience years
    years_pattern = r"(\d+)\+?\s*years?"
    years_matches = re.findall(years_pattern, cv_text, re.IGNORECASE)
    if years_matches:
        cv_info["years_of_experience"] = max([int(y) for y in years_matches])
    
    return cv_info


def extract_job_requirements(job_description: str) -> Dict[str, List[str]]:
    """
    Parse job description and extract key requirements.
    
    Args:
        job_description: Raw job description text
        
    Returns:
        Dictionary containing extracted requirements
    """
    requirements = {
        "full_text": job_description,
        "required_skills": [],
        "nice_to_have": [],
        "responsibilities": [],
    }
    
    # Extract required skills
    required_pattern = r"(?:Required|Must Have).*?(?:Nice to Have|Preferred|Responsibilities|$)"
    required_match = re.search(required_pattern, job_description, re.IGNORECASE | re.DOTALL)
    if required_match:
        required_text = required_match.group(0)
        skills = re.findall(r"[-•]\s*([A-Za-z0-9\s\+#\.]+?)(?:\n|;|,)", required_text)
        requirements["required_skills"] = [s.strip() for s in skills[:15]]
    
    return requirements


def calculate_match_score(cv_info: Dict, job_requirements: Dict) -> float:
    """
    Calculate how well CV matches job requirements (0-100).
    
    Args:
        cv_info: Extracted CV information
        job_requirements: Extracted job requirements
        
    Returns:
        Match score between 0-100
    """
    cv_skills = set(str(s).lower() for s in cv_info.get("skills", []))
    required_skills = set(str(s).lower() for s in job_requirements.get("required_skills", []))
    
    if not required_skills:
        return 50.0
    
    matches = cv_skills.intersection(required_skills)
    score = (len(matches) / len(required_skills)) * 100
    
    return min(score, 100.0)
