import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Interview, InterviewQuestion } from "../types/interview";

interface InterviewState {
  currentInterview: Interview | null;
  currentQuestion: InterviewQuestion | null;
  answers: Record<number, string>;
  progress: number;
}

const initialState: InterviewState = {
  currentInterview: null,
  currentQuestion: null,
  answers: {},
  progress: 0,
};

const interviewSlice = createSlice({
  name: "interview",
  initialState,
  reducers: {
    setCurrentInterview: (state, action: PayloadAction<Interview | null>) => {
      state.currentInterview = action.payload;
    },
    setCurrentQuestion: (state, action: PayloadAction<InterviewQuestion | null>) => {
      state.currentQuestion = action.payload;
    },
    submitAnswerSuccess: (state, action: PayloadAction<{ questionId: number; answer: string }>) => {
      state.answers[action.payload.questionId] = action.payload.answer;
      const total = state.currentInterview?.total_questions ?? 1;
      state.progress = (Object.keys(state.answers).length / total) * 100;
    },
    resetInterview: (state) => {
      state.currentInterview = null;
      state.currentQuestion = null;
      state.answers = {};
      state.progress = 0;
    },
  },
});

export const { resetInterview, setCurrentInterview, setCurrentQuestion, submitAnswerSuccess } =
  interviewSlice.actions;
export default interviewSlice.reducer;
