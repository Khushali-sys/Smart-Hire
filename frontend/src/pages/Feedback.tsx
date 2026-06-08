import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { feedbackService } from "../services/feedback";
import { Feedback as FeedbackType } from "../types/feedback";

export default function Feedback() {
  const params = useParams();
  const [feedback, setFeedback] = useState<FeedbackType | null>(null);

  useEffect(() => {
    const interviewId = Number(params.id);
    if (!Number.isFinite(interviewId)) {
      return;
    }
    feedbackService
      .getFeedback(interviewId)
      .then(setFeedback)
      .catch(async () => {
        const generated = await feedbackService.generateFeedback(interviewId);
        setFeedback(generated);
      });
  }, [params.id]);

  return (
    <div className="page-shell">
      <div className="card stack">
        <h1>Interview Feedback</h1>
        {!feedback ? (
          <p className="muted">Generating or loading feedback...</p>
        ) : (
          <>
            <div className="grid-2">
              <div className="card">
                <strong>Overall</strong>
                <div>{feedback.overall_score}</div>
              </div>
              <div className="card">
                <strong>Communication</strong>
                <div>{feedback.communication_score}</div>
              </div>
              <div className="card">
                <strong>Technical</strong>
                <div>{feedback.technical_score}</div>
              </div>
              <div className="card">
                <strong>Confidence</strong>
                <div>{feedback.confidence_score}</div>
              </div>
            </div>
            <div>
              <h2>Strengths</h2>
              <ul>
                {feedback.strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Areas for Improvement</h2>
              <ul>
                {feedback.areas_for_improvement.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Recommendations</h2>
              <p>{feedback.recommendations}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
