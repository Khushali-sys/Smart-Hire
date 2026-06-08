import logging
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware

from app.config import settings
from app.db.database import Base, engine
from app.routers import auth, feedback, interview, resume

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created")
    yield
    logger.info("Application shutting down")


app = FastAPI(
    title="SmartHire AI",
    description="AI-powered interview preparation platform",
    version="1.0.0",
    lifespan=lifespan,
)

allowed_hosts = [item.strip() for item in settings.ALLOWED_HOSTS.split(",") if item.strip()]
cors_origins = [item.strip() for item in settings.CORS_ORIGINS.split(",") if item.strip()]

app.add_middleware(TrustedHostMiddleware, allowed_hosts=allowed_hosts)
app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
app.include_router(resume.router, prefix="/api/v1/resume", tags=["resume"])
app.include_router(interview.router, prefix="/api/v1/interview", tags=["interview"])
app.include_router(feedback.router, prefix="/api/v1/feedback", tags=["feedback"])


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "SmartHire AI Backend", "version": "1.0.0"}


@app.get("/")
async def root():
    return {"message": "Welcome to SmartHire AI", "docs": "/docs", "health": "/health"}


if __name__ == "__main__":
    import uvicorn

    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=settings.DEBUG)
