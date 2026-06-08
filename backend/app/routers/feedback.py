import json

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.dependencies import get_current_active_user
from app.models.user import User
from app.services.feedback_service import FeedbackService

router = APIRouter()


@router.get("/history")
async def get_feedback_history(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    feedbacks = FeedbackService(db).get_user_feedback_history(current_user.id, limit)
    return [
        {
            "id": feedback.id,
            "interview_id": feedback.interview_id,
            "overall_score": feedback.overall_score,
            "communication_score": feedback.communication_score,
            "technical_score": feedback.technical_score,
            "confidence_score": feedback.confidence_score,
            "report_generated_at": feedback.report_generated_at,
        }
        for feedback in feedbacks
    ]


@router.post("/{interview_id}/generate")
async def generate_feedback(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    feedback = await FeedbackService(db).generate_feedback(interview_id, current_user.id)
    return {
        "id": feedback.id,
        "interview_id": feedback.interview_id,
        "overall_score": feedback.overall_score,
        "communication_score": feedback.communication_score,
        "technical_score": feedback.technical_score,
        "confidence_score": feedback.confidence_score,
        "strengths": feedback.strengths,
        "areas_for_improvement": feedback.areas_for_improvement,
        "recommendations": feedback.recommendations,
        "report_generated_at": feedback.report_generated_at,
    }


@router.get("/{feedback_id}/detailed")
async def get_detailed_analysis(
    feedback_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    feedback = FeedbackService(db).get_feedback(feedback_id, current_user.id)
    detailed_feedback = json.loads(feedback.detailed_feedback) if feedback.detailed_feedback else []
    return {
        "feedback_id": feedback.id,
        "interview_id": feedback.interview_id,
        "scores": {
            "overall_score": feedback.overall_score,
            "communication_score": feedback.communication_score,
            "technical_score": feedback.technical_score,
            "confidence_score": feedback.confidence_score,
        },
        "question_analysis": detailed_feedback,
        "strengths": feedback.strengths,
        "weaknesses": feedback.areas_for_improvement,
        "recommendations": feedback.recommendations,
        "next_steps": [
            "Review areas for improvement",
            "Practice similar interview questions",
            "Focus on technical depth",
        ],
    }


@router.get("/{interview_id}")
async def get_interview_feedback(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    feedback = FeedbackService(db).get_interview_feedback(interview_id, current_user.id)
    detailed_feedback = json.loads(feedback.detailed_feedback) if feedback.detailed_feedback else {}
    return {
        "id": feedback.id,
        "interview_id": feedback.interview_id,
        "overall_score": feedback.overall_score,
        "communication_score": feedback.communication_score,
        "technical_score": feedback.technical_score,
        "confidence_score": feedback.confidence_score,
        "detailed_feedback": detailed_feedback,
        "strengths": feedback.strengths,
        "areas_for_improvement": feedback.areas_for_improvement,
        "recommendations": feedback.recommendations,
        "report_generated_at": feedback.report_generated_at,
    }
