export interface Resume {
  id: number;
  file_name: string;
  skills: string[];
  experience_years: number;
  target_roles: string[];
  is_parsed: boolean;
  created_at: string;
}

export interface InterviewQuestion {
  id: number;
  question_number: number;
  question_text: string;
  category?: string;
  difficulty_level?: string;
}

export interface Interview {
  id: number;
  user_id?: number;
  resume_id?: number;
  job_role: string;
  mode: "text" | "voice";
  status: "pending" | "in_progress" | "completed" | "failed";
  total_questions: number;
  current_question_index: number;
  questions?: InterviewQuestion[];
  answers?: unknown[];
  start_time?: string;
  end_time?: string;
  created_at?: string;
}

export interface AnswerRequest {
  question_id: number;
  answer_text?: string;
  audio_file?: string;
}

export interface InterviewHistoryItem {
  id: number;
  job_role: string;
  mode: "text" | "voice";
  status: string;
  total_questions: number;
  created_at: string;
}
