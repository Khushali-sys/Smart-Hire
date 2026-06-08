import { AnswerRequest, Interview, InterviewHistoryItem } from "../types/interview";

import { apiClient } from "./api";

export const interviewService = {
  startInterview(data: {
    resume_id: number;
    job_role: string;
    mode: "text" | "voice";
    total_questions: number;
  }): Promise<Interview> {
    return apiClient.post<Interview>("/interview/start", data);
  },
  getCurrentQuestion(interviewId: number): Promise<{
    interview_id: number;
    current_question_index: number;
    question_number: number;
    total_questions: number;
    current_question: { id: number; question_number: number; question_text: string; category?: string; difficulty_level?: string };
    progress_percentage: number;
  }> {
    return apiClient.get(`/interview/${interviewId}/current-question`);
  },
  submitAnswer(interviewId: number, answer: AnswerRequest): Promise<{
    next_question_available: boolean;
    interview_completed: boolean;
  }> {
    return apiClient.post(`/interview/${interviewId}/submit-answer`, answer);
  },
  getInterviewHistory(limit?: number): Promise<InterviewHistoryItem[]> {
    return apiClient.get("/interview/user/history", { params: { limit } });
  },
};
