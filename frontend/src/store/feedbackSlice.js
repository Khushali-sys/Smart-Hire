import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    currentFeedback: null,
    feedbackHistory: [],
};
const feedbackSlice = createSlice({
    name: "feedback",
    initialState,
    reducers: {
        setCurrentFeedback: (state, action) => {
            state.currentFeedback = action.payload;
        },
        setFeedbackHistory: (state, action) => {
            state.feedbackHistory = action.payload;
        },
    },
});
export const { setCurrentFeedback, setFeedbackHistory } = feedbackSlice.actions;
export default feedbackSlice.reducer;
