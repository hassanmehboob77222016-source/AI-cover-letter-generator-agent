"""Cover Letter Generator Agent using LangChain and LangGraph."""
import json
from typing import Any, Dict, List
from langchain_groq import ChatGroq
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_core.tools import tool

from app.config import settings
from app.utils.parsers import extract_cv_info, extract_job_requirements, calculate_match_score
from app.tools.search import search_tool


# Define tools
@tool
def search_company_info(company_name: str) -> str:
    """Search for information about a company to personalize the cover letter."""
    import asyncio
    result = asyncio.run(search_tool.search_company_info(company_name))
    return json.dumps(result)


@tool
def search_role_details(job_title: str) -> str:
    """Search for details about a specific job role and best practices."""
    import asyncio
    result = asyncio.run(search_tool.search_role_expertise(job_title))
    return json.dumps(result)


class CoverLetterAgent:
    """Agent for generating personalized cover letters."""
    
    def __init__(self):
        self.llm = ChatGroq(
            model=settings.groq_model,
            api_key=settings.groq_api_key,
            temperature=0.7,
        )
        self.tools = [search_company_info, search_role_details]
        
    async def analyze_cv_and_job(
        self,
        cv_text: str,
        job_description: str
    ) -> Dict[str, Any]:
        """
        Analyze CV and job description to gather context.
        
        Args:
            cv_text: User's CV text
            job_description: Job posting text
            
        Returns:
            Analysis results
        """
        cv_info = extract_cv_info(cv_text)
        job_reqs = extract_job_requirements(job_description)
        match_score = calculate_match_score(cv_info, job_reqs)
        
        return {
            "cv_info": cv_info,
            "job_requirements": job_reqs,
            "match_score": match_score,
            "analysis_complete": True
        }
    
    async def generate_cover_letter(
        self,
        cv_text: str,
        job_description: str,
        company_name: str = None,
        job_title: str = None
    ) -> str:
        """
        Generate a personalized cover letter.
        
        Args:
            cv_text: User's CV
            job_description: Job posting
            company_name: Company name (optional)
            job_title: Job title (optional)
            
        Returns:
            Generated cover letter
        """
        # Step 1: Analyze CV and job
        analysis = await self.analyze_cv_and_job(cv_text, job_description)
        
        # Step 2: Build context prompt
        context_prompt = self._build_context_prompt(
            cv_text,
            job_description,
            analysis,
            company_name,
            job_title
        )
        
        # Step 3: Generate cover letter with LLM
        system_message = SystemMessage(
            content="""You are an expert cover letter writer. Your task is to write a personalized, 
            compelling cover letter that:
            1. Highlights relevant skills and experience
            2. Shows genuine interest in the company and role
            3. Demonstrates understanding of the company's mission/values
            4. Is professional, concise, and impactful
            5. Follows standard cover letter format with proper spacing
            
            Write only the cover letter content without any additional commentary."""
        )
        
        human_message = HumanMessage(content=context_prompt)
        
        # Generate the cover letter
        response = self.llm.invoke([system_message, human_message])
        cover_letter = response.content
        
        return cover_letter
    
    def _build_context_prompt(
        self,
        cv_text: str,
        job_description: str,
        analysis: Dict,
        company_name: str = None,
        job_title: str = None
    ) -> str:
        """Build the prompt for cover letter generation."""
        
        prompt = f"""Based on the following information, generate a personalized cover letter:

APPLICANT'S CV:
{cv_text}

JOB DESCRIPTION:
{job_description}

ANALYSIS:
- Match Score: {analysis.get('match_score', 0):.1f}%
- Key Skills Match: {', '.join(analysis['cv_info'].get('skills', [])[:5])}
- Required Skills: {', '.join(analysis['job_requirements'].get('required_skills', [])[:5])}
"""
        
        if company_name:
            prompt += f"\nCompany Name: {company_name}"
        if job_title:
            prompt += f"Job Title: {job_title}"
        
        prompt += "\n\nGenerate a compelling, personalized cover letter that highlights the candidate's best qualities and shows genuine interest in this specific opportunity."
        
        return prompt
    
    async def refine_cover_letter(
        self,
        cover_letter: str,
        feedback: str
    ) -> str:
        """
        Refine an existing cover letter based on feedback.
        
        Args:
            cover_letter: Original cover letter
            feedback: User feedback for refinement
            
        Returns:
            Refined cover letter
        """
        system_message = SystemMessage(
            content="You are an expert cover letter editor. Refine the cover letter based on the user's feedback while maintaining professional quality."
        )
        
        human_message = HumanMessage(
            content=f"""Please refine this cover letter based on the following feedback:

ORIGINAL COVER LETTER:
{cover_letter}

FEEDBACK:
{feedback}

Please provide only the refined cover letter without any additional commentary."""
        )
        
        response = self.llm.invoke([system_message, human_message])
        return response.content


# Initialize agent
cover_letter_agent = CoverLetterAgent()
