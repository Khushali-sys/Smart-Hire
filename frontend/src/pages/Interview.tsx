import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { useInterview } from "../hooks/useInterview";

export default function Interview() {
  const navigate = useNavigate();
  const params = useParams();
  const interviewId = Number(params.id);
  const { currentQuestion, currentInterview, loadCurrentQuestion, submitAnswer } = useInterview();
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    if (Number.isFinite(interviewId)) {
      loadCurrentQuestion(interviewId).catch(() => undefined);
    }
  }, [interviewId, loadCurrentQuestion]);

  const handleSubmit = async () => {
    if (!currentQuestion) {
      return;
    }
    const result = await submitAnswer(interviewId, {
      question_id: currentQuestion.id,
      answer_text: answer,
    });
    setAnswer("");
    if (result.interview_completed) {
      navigate(`/feedback/${interviewId}`);
      return;
    }
    await loadCurrentQuestion(interviewId);
  };

  return (
    <div className="page-shell">
      <div className="card stack section-card">
        <span className="eyebrow">Live Session</span>
        <h1>{currentInterview?.job_role || "Interview"}</h1>
        <div className="progress-shell">
          <div className="progress-label">
            <span>Interview Progress</span>
            <strong>
              {currentQuestion?.question_number || 1} / {currentInterview?.total_questions ?? "?"}
            </strong>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(((currentQuestion?.question_number || 1) - 1) / (currentInterview?.total_questions || 1)) * 100}%`,
              }}
            />
          </div>
        </div>
        {currentQuestion ? (
          <>
            <div className="question-panel">
              <div className="question-meta">
                <span className="chip">{currentQuestion.category || "general"}</span>
                <span className="chip">{currentQuestion.difficulty_level || "medium"}</span>
              </div>
              <strong>
                Question {currentQuestion.question_number} of {currentInterview?.total_questions ?? "?"}
              </strong>
              <p>{currentQuestion.question_text}</p>
            </div>
            <div className="field">
              <label htmlFor="answer">Your answer</label>
              <textarea
                id="answer"
                rows={6}
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
              />
            </div>
            <button className="btn-primary" disabled={!answer.trim()} onClick={handleSubmit} type="button">
              Submit Answer
            </button>
          </>
        ) : (
          <p className="muted">Loading current question...</p>
        )}
      </div>
    </div>
  );
}
