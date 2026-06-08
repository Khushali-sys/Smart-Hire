import { Feedback } from "../types/feedback";

import { apiClient } from "./api";

export const feedbackService = {
  generateFeedback(interviewId: number): Promise<Feedback> {
    return apiClient.post<Feedback>(`/feedback/${interviewId}/generate`, {});
  },
  getFeedback(interviewId: number): Promise<Feedback> {
    return apiClient.get<Feedback>(`/feedback/${interviewId}`);
  },
};
