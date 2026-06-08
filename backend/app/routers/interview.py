from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.database import get_db
from app.dependencies import get_current_active_user
from app.models.user import User
from app.schemas.interview import AnswerRequest, InterviewCreate
from app.services.interview_service import InterviewService

router = APIRouter()


@router.post("/start")
async def start_interview(
    interview_data: InterviewCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    interview = await InterviewService(db).start_interview(current_user.id, interview_data)
    return {
        "id": interview.id,
        "job_role": interview.job_role,
        "mode": interview.mode,
        "status": interview.status,
        "total_questions": interview.total_questions,
        "current_question_index": interview.current_question_index,
        "start_time": interview.start_time,
        "message": "Interview started successfully",
    }


@router.get("/user/history")
async def get_interview_history(
    limit: int = 10,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    interviews = InterviewService(db).get_user_interviews(current_user.id, limit)
    return [
        {
            "id": interview.id,
            "job_role": interview.job_role,
            "mode": interview.mode,
            "status": interview.status,
            "total_questions": interview.total_questions,
            "created_at": interview.created_at,
        }
        for interview in interviews
    ]


@router.get("/{interview_id}/current-question")
async def get_current_question(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return InterviewService(db).get_current_question(interview_id, current_user.id)


@router.post("/{interview_id}/submit-answer")
async def submit_answer(
    interview_id: int,
    answer_data: AnswerRequest,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return await InterviewService(db).submit_answer(interview_id, current_user.id, answer_data)


@router.get("/{interview_id}")
async def get_interview(
    interview_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    interview = InterviewService(db).get_interview_details(interview_id, current_user.id)
    return {
        "id": interview.id,
        "user_id": interview.user_id,
        "resume_id": interview.resume_id,
        "job_role": interview.job_role,
        "mode": interview.mode,
        "status": interview.status,
        "total_questions": interview.total_questions,
        "current_question_index": interview.current_question_index,
        "questions": interview.questions,
        "answers": interview.answers,
        "start_time": interview.start_time,
        "end_time": interview.end_time,
        "created_at": interview.created_at,
    }
