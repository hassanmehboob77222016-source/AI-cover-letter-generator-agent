from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""
    
    # API Configuration
    app_name: str = "Cover Letter Generator Agent"
    app_version: str = "1.0.0"
    debug: bool = False
    
    # LLM Configuration
    groq_api_key: str
    groq_model: str = "llama-3.3-70b-versatile"
    
    # Search Configuration
    tavily_api_key: str
    
    # CORS Configuration
    cors_origins: list = ["http://localhost:3000", "http://localhost:5173"]
    
    class Config:
        env_file = ".env"
        case_sensitive = False
        extra = "ignore"


settings = Settings()
