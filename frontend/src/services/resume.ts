import { Resume } from "../types/interview";

import { apiClient } from "./api";

export const resumeService = {
  uploadResume(file: File): Promise<Resume> {
    return apiClient.uploadFile<Resume>("/resume/upload", file);
  },
  listResumes(): Promise<Resume[]> {
    return apiClient.get<Resume[]>("/resume/list");
  },
};
