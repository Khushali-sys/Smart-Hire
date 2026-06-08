import json
import os
from typing import List

import PyPDF2
from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.config import settings
from app.models.user import Resume
from app.services.ai_service import AIService


class ResumeService:
    def __init__(self, db: Session):
        self.db = db
        self.ai_service = AIService()

    def extract_text_from_file(self, file_path: str) -> str:
        if not file_path.lower().endswith(".pdf"):
            raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only PDF files are supported")
        try:
            text = ""
            with open(file_path, "rb") as file:
                pdf_reader = PyPDF2.PdfReader(file)
                for page in pdf_reader.pages:
                    text += page.extract_text() or ""
            return text
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Failed to extract file content: {exc}",
            ) from exc

    def save_resume_file(self, file_content: bytes, file_name: str, user_id: int) -> str:
        os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
        file_path = os.path.join(settings.UPLOAD_DIR, f"{user_id}_{file_name}")
        with open(file_path, "wb") as file:
            file.write(file_content)
        return file_path

    async def parse_resume(self, user_id: int, file_path: str, file_name: str) -> Resume:
        try:
            resume_text = self.extract_text_from_file(file_path)
            parsed_data = await self.ai_service.parse_resume_content(resume_text)
            resume = Resume(
                user_id=user_id,
                file_path=file_path,
                file_name=file_name,
                parsed_content=json.dumps(parsed_data.get("full_content", {})),
                skills=json.dumps(parsed_data.get("skills", [])),
                experience_years=parsed_data.get("years_of_experience", 0),
                target_roles=json.dumps(parsed_data.get("target_roles", [])),
                is_parsed=True,
            )
            self.db.add(resume)
            self.db.commit()
            self.db.refresh(resume)
            return resume
        except HTTPException:
            raise
        except Exception as exc:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Failed to parse resume: {exc}",
            ) from exc

    def get_user_resumes(self, user_id: int) -> List[Resume]:
        return self.db.query(Resume).filter(Resume.user_id == user_id).all()

    def get_resume_by_id(self, resume_id: int, user_id: int) -> Resume:
        resume = self.db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == user_id).first()
        if not resume:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Resume not found")
        return resume

    def delete_resume(self, resume_id: int, user_id: int) -> dict:
        resume = self.get_resume_by_id(resume_id, user_id)
        if os.path.exists(resume.file_path):
            os.remove(resume.file_path)
        self.db.delete(resume)
        self.db.commit()
        return {"message": "Resume deleted successfully"}

    def get_resume_skills(self, resume_id: int) -> List[str]:
        resume = self.db.query(Resume).filter(Resume.id == resume_id).first()
        if not resume:
            return []
        return json.loads(resume.skills) if resume.skills else []
