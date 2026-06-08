import logging

from app.config import settings

logger = logging.getLogger(__name__)


class EmailService:
    def __init__(self):
        self.smtp_server = settings.SMTP_SERVER
        self.smtp_port = settings.SMTP_PORT
        self.sender_email = settings.SMTP_USER
        self.sender_password = settings.SMTP_PASSWORD
        self.from_email = settings.SMTP_FROM_EMAIL

    async def send_registration_confirmation(self, email: str, username: str) -> bool:
        logger.info("Pretending to send registration email to %s for %s", email, username)
        return True

    async def send_feedback_ready(self, email: str, interview_id: int) -> bool:
        logger.info("Pretending to send feedback-ready email to %s for interview %s", email, interview_id)
        return True

    async def send_password_reset(self, email: str, reset_token: str) -> bool:
        logger.info("Pretending to send password-reset email to %s with token %s", email, reset_token)
        return True
