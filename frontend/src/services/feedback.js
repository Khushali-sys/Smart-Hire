import { apiClient } from "./api";
export const feedbackService = {
    generateFeedback(interviewId) {
        return apiClient.post(`/feedback/${interviewId}/generate`, {});
    },
    getFeedback(interviewId) {
        return apiClient.get(`/feedback/${interviewId}`);
    },
};
