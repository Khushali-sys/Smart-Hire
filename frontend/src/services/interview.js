import { apiClient } from "./api";
export const interviewService = {
    startInterview(data) {
        return apiClient.post("/interview/start", data);
    },
    getCurrentQuestion(interviewId) {
        return apiClient.get(`/interview/${interviewId}/current-question`);
    },
    submitAnswer(interviewId, answer) {
        return apiClient.post(`/interview/${interviewId}/submit-answer`, answer);
    },
    getInterviewHistory(limit) {
        return apiClient.get("/interview/user/history", { params: { limit } });
    },
};
