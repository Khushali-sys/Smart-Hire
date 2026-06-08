import { apiClient } from "./api";
export const resumeService = {
    uploadResume(file) {
        return apiClient.uploadFile("/resume/upload", file);
    },
    listResumes() {
        return apiClient.get("/resume/list");
    },
};
