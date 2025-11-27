from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    mongodb_url: str = "mongodb://localhost:27017/prou_db"
    secret_key: str = "diya_super_secure_project_key_2025"
    database_name: str = "prou_db"

    class Config:
        env_file = ".env"
        case_sensitive = False

settings = Settings()

