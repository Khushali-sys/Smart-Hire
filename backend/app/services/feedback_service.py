import json
from typing import Dict, List

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.feedback import Feedback
from app.models.interview import Interview, InterviewStatus
from app.services.ai_service import AIService


class FeedbackService:
    def __init__(self, db: Session):
        self.db = db
        self.ai_service = AIService()

    async def generate_feedback(self, interview_id: int, user_id: int) -> Feedback:
        interview = self.db.query(Interview).filter(Interview.id == interview_id, Interview.user_id == user_id).first()
        if not interview:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
        if interview.status != InterviewStatus.COMPLETED:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Interview is not completed")

        existing_feedback = self.db.query(Feedback).filter(Feedback.interview_id == interview_id).first()
        if existing_feedback:
            return existing_feedback

        scores = self._calculate_scores(interview.answers or [])
        report = await self.ai_service.generate_performance_report(
            interview_data={"job_role": interview.job_role, "total_questions": interview.total_questions},
            evaluations=interview.answers or [],
        )

        feedback = Feedback(
            interview_id=interview_id,
            overall_score=scores["overall_score"],
            communication_score=scores["communication_score"],
            technical_score=scores["technical_score"],
            confidence_score=scores["confidence_score"],
            detailed_feedback=json.dumps(interview.answers or []),
            strengths=report.get("top_strengths", []),
            areas_for_improvement=report.get("areas_for_improvement", []),
            recommendations=report.get("role_specific_recommendations", ""),
        )
        self.db.add(feedback)
        self.db.commit()
        self.db.refresh(feedback)
        return feedback

    def _calculate_scores(self, answers: List[Dict]) -> Dict:
        if not answers:
            return {
                "overall_score": 0,
                "communication_score": 0,
                "technical_score": 0,
                "confidence_score": 0,
            }
        confidence_map = {"low": 33, "medium": 66, "high": 100}
        overall = [answer.get("overall_score", 0) for answer in answers]
        communication = [answer.get("communication_quality_score", 0) for answer in answers]
        technical = [answer.get("technical_correctness_score", 0) for answer in answers]
        confidence = [confidence_map.get(answer.get("confidence_level", "medium"), 66) for answer in answers]
        return {
            "overall_score": round(sum(overall) / len(overall), 2),
            "communication_score": round(sum(communication) / len(communication), 2),
            "technical_score": round(sum(technical) / len(technical), 2),
            "confidence_score": round(sum(confidence) / len(confidence), 2),
        }

    def get_feedback(self, feedback_id: int, user_id: int) -> Feedback:
        feedback = self.db.query(Feedback).filter(Feedback.id == feedback_id).first()
        if not feedback:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Feedback not found")
        if feedback.interview.user_id != user_id:
            raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Unauthorized")
        return feedback

    def get_interview_feedback(self, interview_id: int, user_id: int) -> Feedback:
        interview = self.db.query(Interview).filter(Interview.id == interview_id, Interview.user_id == user_id).first()
        if not interview:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
        feedback = self.db.query(Feedback).filter(Feedback.interview_id == interview_id).first()
        if not feedback:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Feedback not yet generated")
        return feedback

    async def generate_report_pdf(self, feedback_id: int) -> bytes:
        feedback = self.db.query(Feedback).filter(Feedback.id == feedback_id).first()
        if not feedback:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Feedback not found")
        return b"PDF Report would be generated here"

    def get_user_feedback_history(self, user_id: int, limit: int = 10) -> List[Feedback]:
        return self.db.query(Feedback).join(Interview).filter(Interview.user_id == user_id).order_by(Feedback.report_generated_at.desc()).limit(limit).all()
