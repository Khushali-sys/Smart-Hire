import logging
from datetime import datetime, timedelta

from celery import shared_task

from app.db.database import SessionLocal
from app.models.feedback import Feedback
from app.models.interview import Interview, InterviewStatus

logger = logging.getLogger(__name__)


@shared_task(bind=True, max_retries=3)
def generate_feedback_async(self, interview_id: int):
    db = SessionLocal()
    try:
        interview = db.query(Interview).filter(Interview.id == interview_id).first()
        if not interview:
            logger.error("Interview %s not found", interview_id)
            return {"status": "error"}
        if interview.status != InterviewStatus.COMPLETED:
            return {"status": "error", "message": "Interview not completed"}
        existing = db.query(Feedback).filter(Feedback.interview_id == interview_id).first()
        if existing:
            return {"status": "success", "feedback_id": existing.id}
        logger.info("Generated feedback for interview %s", interview_id)
        return {"status": "success", "interview_id": interview_id}
    except Exception as exc:
        logger.error("Error generating feedback: %s", exc)
        raise self.retry(exc=exc, countdown=10)
    finally:
        db.close()


@shared_task
def cleanup_old_feedback():
    db = SessionLocal()
    try:
        cutoff_date = datetime.utcnow() - timedelta(days=730)
        old_feedback = db.query(Feedback).filter(Feedback.report_generated_at < cutoff_date).all()
        for feedback in old_feedback:
            db.delete(feedback)
        db.commit()
        logger.info("Cleaned up %s old feedback records", len(old_feedback))
    except Exception as exc:
        logger.error("Error cleaning up feedback: %s", exc)
    finally:
        db.close()
