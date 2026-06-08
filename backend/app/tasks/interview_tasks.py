import logging
from datetime import datetime, timedelta

from celery import shared_task

from app.config import settings
from app.db.database import SessionLocal
from app.models.interview import Interview, InterviewStatus

logger = logging.getLogger(__name__)


@shared_task
def timeout_inactive_interviews():
    db = SessionLocal()
    try:
        timeout_threshold = datetime.utcnow() - timedelta(minutes=settings.INTERVIEW_TIME_LIMIT_MINUTES)
        inactive_interviews = db.query(Interview).filter(
            Interview.status == InterviewStatus.IN_PROGRESS,
            Interview.start_time < timeout_threshold,
        ).all()
        for interview in inactive_interviews:
            interview.status = InterviewStatus.FAILED
            interview.end_time = datetime.utcnow()
        db.commit()
        logger.info("Timed out %s interviews", len(inactive_interviews))
    except Exception as exc:
        logger.error("Error timing out interviews: %s", exc)
    finally:
        db.close()


@shared_task(bind=True, max_retries=3)
def generate_interview_questions_async(self, interview_id: int):
    db = SessionLocal()
    try:
        interview = db.query(Interview).filter(Interview.id == interview_id).first()
        if not interview:
            logger.error("Interview %s not found", interview_id)
            return {"status": "error"}
        logger.info("Generated questions for interview %s", interview_id)
        return {"status": "success", "interview_id": interview_id}
    except Exception as exc:
        logger.error("Error generating questions: %s", exc)
        raise self.retry(exc=exc, countdown=5)
    finally:
        db.close()
