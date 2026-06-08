from functools import lru_cache
from typing import List
from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DEBUG: bool = False
    APP_NAME: str = "SmartHire AI"
    API_V1_STR: str = "/api/v1"

    DATABASE_URL: str = "sqlite:///./smarthire.db"
    SQLALCHEMY_ECHO: bool = False

    REDIS_URL: str = "redis://localhost:6379/0"

    SECRET_KEY: str = "your-secret-key-change-in-production"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    OPENAI_API_KEY: str = ""
    OPENAI_MODEL: str = "gpt-4-turbo"
    OPENAI_EMBEDDING_MODEL: str = "text-embedding-3-small"

    MAX_UPLOAD_SIZE: int = 10 * 1024 * 1024
    ALLOWED_FILE_TYPES: List[str] = ["pdf"]
    UPLOAD_DIR: str = "./uploads"

    CORS_ORIGINS: str = "http://localhost:3000,http://localhost:5173,https://yourdomain.com"
    ALLOWED_HOSTS: str = "localhost,127.0.0.1"

    CELERY_BROKER_URL: str = "redis://localhost:6379/1"
    CELERY_RESULT_BACKEND: str = "redis://localhost:6379/2"

    SMTP_SERVER: str = "smtp.gmail.com"
    SMTP_PORT: int = 587
    SMTP_USER: str = ""
    SMTP_PASSWORD: str = ""
    SMTP_FROM_EMAIL: str = "noreply@smarthire.ai"

    MAX_QUESTIONS_PER_INTERVIEW: int = 5
    INTERVIEW_TIME_LIMIT_MINUTES: int = 60
    AUDIO_SAMPLE_RATE: int = 16000
    MAX_AUDIO_LENGTH_SECONDS: int = 300

    WHISPER_MODEL: str = "whisper-1"

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True, extra="ignore")

    @field_validator("DEBUG", mode="before")
    @classmethod
    def parse_debug(cls, value):
        if isinstance(value, str):
            lowered = value.strip().lower()
            if lowered in {"1", "true", "yes", "on", "debug"}:
                return True
            if lowered in {"0", "false", "no", "off", "release", ""}:
                return False
        return value

@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
