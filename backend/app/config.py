from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    database_url: str = 'sqlite:///./app.db'
    groq_api_key: str = ''
    llm_model: str = 'llama-3.3-70b-versatile'
    embedding_model: str = 'sentence-transformers/all-MiniLM-L6-v2'
    class Config:
        env_file = '.env'

settings = Settings()
