export interface Feedback {
  id: number;
  interview_id: number;
  overall_score: number;
  communication_score: number;
  technical_score: number;
  confidence_score: number;
  strengths: string[];
  areas_for_improvement: string[];
  recommendations: string;
  report_generated_at: string;
}

export interface DetailedAnalysis {
  feedback_id: number;
  interview_id: number;
  scores: {
    overall_score: number;
    communication_score: number;
    technical_score: number;
    confidence_score: number;
  };
  question_analysis: Array<Record<string, unknown>>;
  strengths: string[];
  weaknesses: string[];
  recommendations: string;
  next_steps: string[];
}
