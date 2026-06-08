import json
from datetime import datetime
from typing import Dict, List

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.interview import Interview, InterviewAnswer, InterviewMode, InterviewQuestion, InterviewStatus
from app.models.user import Resume
from app.schemas.interview import AnswerRequest, InterviewCreate
from app.services.ai_service import AIService
from app.services.speech_service import SpeechService


class InterviewService:
    def __init__(self, db: Session):
        self.db = db
        self.ai_service = AIService()
        self.speech_service = SpeechService()

    async def start_interview(self, user_id: int, interview_data: InterviewCreate) -> Interview:
        resume = self.db.query(Resume).filter(Resume.id == interview_data.resume_id, Resume.user_id == user_id).first()
        if not resume:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume not found")

        questions = await self.ai_service.generate_interview_questions(
            job_role=interview_data.job_role,
            skills=json.loads(resume.skills) if resume.skills else [],
            experience_years=resume.experience_years or 0,
            num_questions=interview_data.total_questions,
            resume_context={
                "target_roles": json.loads(resume.target_roles) if resume.target_roles else [],
                "projects": json.loads(resume.parsed_content).get("projects", [])
                if resume.parsed_content and resume.parsed_content.strip().startswith("{")
                else [],
                "parsed_content": json.loads(resume.parsed_content)
                if resume.parsed_content and resume.parsed_content.strip().startswith("{")
                else resume.parsed_content,
            },
        )

        normalized_questions = []
        for idx, question in enumerate(questions):
            normalized_questions.append(
                {
                    "id": idx + 1,
                    "question_number": idx + 1,
                    "question_text": question.get("question_text", f"Question {idx + 1}"),
                    "category": question.get("category", "general"),
                    "difficulty_level": question.get("difficulty_level", "medium"),
                    "expected_points": question.get("expected_points", []),
                }
            )

        interview = Interview(
            user_id=user_id,
            resume_id=interview_data.resume_id,
            job_role=interview_data.job_role,
            mode=interview_data.mode,
            status=InterviewStatus.IN_PROGRESS,
            total_questions=interview_data.total_questions,
            questions=normalized_questions,
            start_time=datetime.utcnow(),
        )
        self.db.add(interview)
        self.db.commit()
        self.db.refresh(interview)

        persisted_questions: List[InterviewQuestion] = []
        for question in normalized_questions:
            db_question = InterviewQuestion(
                interview_id=interview.id,
                question_number=question["question_number"],
                question_text=question["question_text"],
                category=question["category"],
                difficulty_level=question["difficulty_level"],
            )
            self.db.add(db_question)
            persisted_questions.append(db_question)
        self.db.commit()
        for index, db_question in enumerate(persisted_questions):
            normalized_questions[index]["id"] = db_question.id
        interview.questions = normalized_questions
        self.db.commit()
        self.db.refresh(interview)
        return interview

    def get_current_question(self, interview_id: int, user_id: int) -> Dict:
        interview = self.db.query(Interview).filter(Interview.id == interview_id, Interview.user_id == user_id).first()
        if not interview:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
        if interview.status != InterviewStatus.IN_PROGRESS:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Interview is not in progress")
        if interview.current_question_index >= len(interview.questions):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="All questions have been answered")

        current_question = interview.questions[interview.current_question_index]
        return {
            "interview_id": interview.id,
            "current_question_index": interview.current_question_index,
            "question_number": interview.current_question_index + 1,
            "total_questions": interview.total_questions,
            "current_question": current_question,
            "progress_percentage": (interview.current_question_index / interview.total_questions) * 100,
        }

    async def submit_answer(self, interview_id: int, user_id: int, answer_data: AnswerRequest) -> Dict:
        interview = self.db.query(Interview).filter(Interview.id == interview_id, Interview.user_id == user_id).first()
        if not interview:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")

        current_question_idx = interview.current_question_index
        if current_question_idx >= len(interview.questions):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Interview already completed")

        current_question = interview.questions[current_question_idx]
        answer_text = (answer_data.answer_text or "").strip()
        audio_path = None

        if interview.mode == InterviewMode.VOICE and answer_data.audio_file:
            audio_path = self.speech_service.save_audio_file(
                audio_data=bytes.fromhex(answer_data.audio_file),
                user_id=user_id,
                interview_id=interview_id,
                question_number=current_question_idx + 1,
            )
            answer_text = await self.speech_service.process_voice_response(audio_path)

        if not answer_text:
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Answer text is required")

        evaluation = await self.ai_service.evaluate_answer(
            question=current_question.get("question_text", ""),
            answer=answer_text,
            job_role=interview.job_role,
            expected_points=current_question.get("expected_points", []),
        )

        db_question = self.db.query(InterviewQuestion).filter(
            InterviewQuestion.interview_id == interview_id,
            InterviewQuestion.question_number == current_question_idx + 1,
        ).first()
        if not db_question:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview question not found")

        self.db.add(
            InterviewAnswer(
                interview_id=interview_id,
                question_id=db_question.id,
                answer_text=answer_text,
                audio_file_path=audio_path,
                transcribed_text=answer_text if interview.mode == InterviewMode.VOICE else None,
            )
        )

        answers = list(interview.answers or [])
        answers.append(evaluation)
        interview.answers = answers
        interview.current_question_index += 1

        if interview.current_question_index >= interview.total_questions:
            interview.status = InterviewStatus.COMPLETED
            interview.end_time = datetime.utcnow()

        self.db.commit()
        return {
            "question_number": current_question_idx + 1,
            "evaluation": evaluation,
            "next_question_available": interview.current_question_index < interview.total_questions,
            "interview_completed": interview.status == InterviewStatus.COMPLETED,
        }

    def get_interview_details(self, interview_id: int, user_id: int) -> Interview:
        interview = self.db.query(Interview).filter(Interview.id == interview_id, Interview.user_id == user_id).first()
        if not interview:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Interview not found")
        return interview

    def get_user_interviews(self, user_id: int, limit: int = 10) -> List[Interview]:
        return self.db.query(Interview).filter(Interview.user_id == user_id).order_by(Interview.created_at.desc()).limit(limit).all()
