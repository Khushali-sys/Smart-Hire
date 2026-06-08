from datetime import datetime

from sqlalchemy import JSON, Column, DateTime, Float, ForeignKey, Integer, Text
from sqlalchemy.orm import relationship

from app.db.database import Base


class Feedback(Base):
    __tablename__ = "feedback"

    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id"), nullable=False, unique=True)
    overall_score = Column(Float, default=0)
    communication_score = Column(Float, default=0)
    technical_score = Column(Float, default=0)
    confidence_score = Column(Float, default=0)
    detailed_feedback = Column(Text)
    strengths = Column(JSON, default=list)
    areas_for_improvement = Column(JSON, default=list)
    recommendations = Column(Text, default="")
    report_generated_at = Column(DateTime, default=datetime.utcnow)

    interview = relationship("Interview", back_populates="feedback")
