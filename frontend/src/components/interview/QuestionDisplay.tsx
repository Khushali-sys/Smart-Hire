import { useState } from "react";

import { InterviewQuestion } from "../../types/interview";

interface QuestionDisplayProps {
  question: InterviewQuestion;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
  isLoading: boolean;
}

export default function QuestionDisplay({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  isLoading,
}: QuestionDisplayProps) {
  const [answer, setAnswer] = useState("");

  return (
    <div className="card stack">
      <div>
        <strong>
          Question {questionNumber} of {totalQuestions}
        </strong>
        <p>{question.question_text}</p>
      </div>
      <textarea rows={6} value={answer} onChange={(event) => setAnswer(event.target.value)} />
      <button
        className="btn-primary"
        disabled={isLoading || !answer.trim()}
        onClick={() => {
          onAnswer(answer);
          setAnswer("");
        }}
        type="button"
      >
        {isLoading ? "Submitting..." : "Submit Answer"}
      </button>
    </div>
  );
}
