import logging
import os
from datetime import datetime, timedelta

from celery import shared_task

from app.db.database import SessionLocal
from app.models.user import Resume

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3)
def parse_resume_async(self, resume_id: int):
    db = SessionLocal()
    try:
      resume = db.query(Resume).filter(Resume.id == resume_id).first()
      if not resume:
          logger.error("Resume %s not found", resume_id)
          return {"status": "error", "message": "Resume not found"}
      resume.is_parsed = True
      db.commit()
      logger.info("Resume %s parsed successfully", resume_id)
      return {"status": "success", "resume_id": resume_id}
    except Exception as exc:
      logger.error("Error parsing resume %s: %s", resume_id, exc)
      raise self.retry(exc=exc, countdown=5)
    finally:
      db.close()


@shared_task
def cleanup_old_resumes():
    db = SessionLocal()
    try:
        cutoff_date = datetime.utcnow() - timedelta(days=365)
        old_resumes = db.query(Resume).filter(Resume.created_at < cutoff_date).all()
        for resume in old_resumes:
            if os.path.exists(resume.file_path):
                os.remove(resume.file_path)
            db.delete(resume)
        db.commit()
        logger.info("Cleaned up %s old resumes", len(old_resumes))
    except Exception as exc:
        logger.error("Error cleaning up resumes: %s", exc)
    finally:
        db.close()
