from datetime import datetime
from enum import Enum
from typing import List, Optional

from pydantic import BaseModel, Field


class InterviewMode(str, Enum):
    TEXT = "text"
    VOICE = "voice"


class InterviewStatus(str, Enum):
    PENDING = "pending"
    IN_PROGRESS = "in_progress"
    COMPLETED = "completed"
    FAILED = "failed"


class QuestionResponse(BaseModel):
    id: int
    question_number: int
    question_text: str
    category: Optional[str] = None
    difficulty_level: Optional[str] = None


class AnswerRequest(BaseModel):
    question_id: int
    answer_text: Optional[str] = None
    audio_file: Optional[str] = None


class AnswerResponse(BaseModel):
    id: int
    question_id: int
    answer_text: str
    transcribed_text: Optional[str] = None
    answered_at: datetime


class InterviewCreate(BaseModel):
    resume_id: int
    job_role: str
    mode: InterviewMode = InterviewMode.TEXT
    total_questions: int = Field(5, ge=1, le=10)


class InterviewResponse(BaseModel):
    id: int
    user_id: int
    resume_id: int
    job_role: str
    mode: InterviewMode
    status: InterviewStatus
    total_questions: int
    current_question_index: int
    questions: List[dict]
    answers: Optional[List[dict]] = None
    start_time: Optional[datetime] = None
    end_time: Optional[datetime] = None
    created_at: datetime

    class Config:
        from_attributes = True


class InterviewProgressResponse(BaseModel):
    interview_id: int
    current_question_index: int
    total_questions: int
    current_question: dict
    progress_percentage: float
