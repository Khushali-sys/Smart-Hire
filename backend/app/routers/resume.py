import json

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile, status
from sqlalchemy.orm import Session

from app.config import settings
from app.db.database import get_db
from app.dependencies import get_current_active_user
from app.models.user import User
from app.services.resume_service import ResumeService

router = APIRouter()


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    if file.content_type not in ["application/pdf"]:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Only PDF files are allowed")

    content = await file.read()
    if len(content) > settings.MAX_UPLOAD_SIZE:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"File too large (max {settings.MAX_UPLOAD_SIZE} bytes)",
        )

    service = ResumeService(db)
    filename = file.filename or "resume.pdf"
    file_path = service.save_resume_file(content, filename, current_user.id)
    resume = await service.parse_resume(current_user.id, file_path, filename)

    return {
        "id": resume.id,
        "file_name": resume.file_name,
        "skills": json.loads(resume.skills) if resume.skills else [],
        "experience_years": resume.experience_years,
        "target_roles": json.loads(resume.target_roles) if resume.target_roles else [],
        "is_parsed": resume.is_parsed,
        "created_at": resume.created_at,
    }


@router.get("/list")
async def list_resumes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    resumes = ResumeService(db).get_user_resumes(current_user.id)
    return [
        {
            "id": resume.id,
            "file_name": resume.file_name,
            "skills": json.loads(resume.skills) if resume.skills else [],
            "experience_years": resume.experience_years,
            "target_roles": json.loads(resume.target_roles) if resume.target_roles else [],
            "is_parsed": resume.is_parsed,
            "created_at": resume.created_at,
        }
        for resume in resumes
    ]


@router.get("/{resume_id}")
async def get_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    resume = ResumeService(db).get_resume_by_id(resume_id, current_user.id)
    return {
        "id": resume.id,
        "file_name": resume.file_name,
        "skills": json.loads(resume.skills) if resume.skills else [],
        "experience_years": resume.experience_years,
        "target_roles": json.loads(resume.target_roles) if resume.target_roles else [],
        "is_parsed": resume.is_parsed,
        "created_at": resume.created_at,
    }


@router.delete("/{resume_id}")
async def delete_resume(
    resume_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_active_user),
):
    return ResumeService(db).delete_resume(resume_id, current_user.id)
