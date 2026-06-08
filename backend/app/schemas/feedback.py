from datetime import datetime
from typing import List

from pydantic import BaseModel


class ScoreBreakdown(BaseModel):
    overall_score: float
    communication_score: float
    technical_score: float
    confidence_score: float


class FeedbackResponse(BaseModel):
    id: int
    interview_id: int
    overall_score: float
    communication_score: float
    technical_score: float
    confidence_score: float
    detailed_feedback: dict
    strengths: List[str]
    areas_for_improvement: List[str]
    recommendations: str
    report_generated_at: datetime

    class Config:
        from_attributes = True


class DetailedAnalysisResponse(BaseModel):
    feedback_id: int
    interview_id: int
    scores: ScoreBreakdown
    question_analysis: List[dict]
    strengths: List[str]
    weaknesses: List[str]
    recommendations: str
    next_steps: List[str]
