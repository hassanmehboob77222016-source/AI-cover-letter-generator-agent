"""Search tools using Tavily API."""
from tavily import TavilyClient
from typing import List, Dict
from app.config import settings


class SearchTool:
    """Tool for searching company information and industry trends using Tavily."""
    
    def __init__(self):
        self.client = TavilyClient(api_key=settings.tavily_api_key)
    
    async def search_company_info(self, company_name: str) -> Dict:
        """
        Search for information about a company.
        
        Args:
            company_name: Name of the company
            
        Returns:
            Dictionary with company information
        """
        try:
            response = self.client.search(
                f"company {company_name} information overview",
                max_results=5
            )
            return {
                "company_name": company_name,
                "results": response.get("results", []),
                "success": True
            }
        except Exception as e:
            return {
                "company_name": company_name,
                "error": str(e),
                "success": False
            }
    
    async def search_industry_trends(self, industry: str) -> Dict:
        """
        Search for industry trends and best practices.
        
        Args:
            industry: Industry name
            
        Returns:
            Dictionary with industry information
        """
        try:
            response = self.client.search(
                f"{industry} industry trends 2024",
                max_results=5
            )
            return {
                "industry": industry,
                "results": response.get("results", []),
                "success": True
            }
        except Exception as e:
            return {
                "industry": industry,
                "error": str(e),
                "success": False
            }
    
    async def search_role_expertise(self, role: str) -> Dict:
        """
        Search for best practices and skills for a specific role.
        
        Args:
            role: Job role/title
            
        Returns:
            Dictionary with role-specific information
        """
        try:
            response = self.client.search(
                f"{role} role responsibilities best practices skills",
                max_results=5
            )
            return {
                "role": role,
                "results": response.get("results", []),
                "success": True
            }
        except Exception as e:
            return {
                "role": role,
                "error": str(e),
                "success": False
            }


# Initialize search tool
search_tool = SearchTool()
