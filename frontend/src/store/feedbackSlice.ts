import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { Feedback } from "../types/feedback";

interface FeedbackState {
  currentFeedback: Feedback | null;
  feedbackHistory: Feedback[];
}

const initialState: FeedbackState = {
  currentFeedback: null,
  feedbackHistory: [],
};

const feedbackSlice = createSlice({
  name: "feedback",
  initialState,
  reducers: {
    setCurrentFeedback: (state, action: PayloadAction<Feedback | null>) => {
      state.currentFeedback = action.payload;
    },
    setFeedbackHistory: (state, action: PayloadAction<Feedback[]>) => {
      state.feedbackHistory = action.payload;
    },
  },
});

export const { setCurrentFeedback, setFeedbackHistory } = feedbackSlice.actions;
export default feedbackSlice.reducer;
