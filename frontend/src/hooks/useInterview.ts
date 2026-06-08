import { useCallback } from "react";

import { feedbackService } from "../services/feedback";
import { interviewService } from "../services/interview";
import { setCurrentFeedback } from "../store/feedbackSlice";
import { resetInterview, setCurrentInterview, setCurrentQuestion, submitAnswerSuccess } from "../store/interviewSlice";
import { useAppDispatch, useAppSelector } from "../store/store";
import { AnswerRequest } from "../types/interview";

export const useInterview = () => {
  const dispatch = useAppDispatch();
  const interviewState = useAppSelector((state) => state.interview);

  const startInterview = useCallback(
    async (payload: {
      resume_id: number;
      job_role: string;
      mode: "text" | "voice";
      total_questions: number;
    }) => {
      const interview = await interviewService.startInterview(payload);
      dispatch(setCurrentInterview(interview));
      return interview;
    },
    [dispatch]
  );

  const loadCurrentQuestion = useCallback(
    async (interviewId: number) => {
      const result = await interviewService.getCurrentQuestion(interviewId);
      dispatch(setCurrentQuestion(result.current_question));
      return result;
    },
    [dispatch]
  );

  const submitAnswer = useCallback(
    async (interviewId: number, answer: AnswerRequest) => {
      const result = await interviewService.submitAnswer(interviewId, answer);
      if (interviewState.currentQuestion && answer.answer_text) {
        dispatch(
          submitAnswerSuccess({
            questionId: interviewState.currentQuestion.id,
            answer: answer.answer_text,
          })
        );
      }
      return result;
    },
    [dispatch, interviewState.currentQuestion]
  );

  const loadFeedback = useCallback(
    async (interviewId: number) => {
      const feedback = await feedbackService.getFeedback(interviewId);
      dispatch(setCurrentFeedback(feedback));
      return feedback;
    },
    [dispatch]
  );

  return {
    ...interviewState,
    startInterview,
    loadCurrentQuestion,
    submitAnswer,
    loadFeedback,
    clear: () => dispatch(resetInterview()),
  };
};
