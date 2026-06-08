import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    currentInterview: null,
    currentQuestion: null,
    answers: {},
    progress: 0,
};
const interviewSlice = createSlice({
    name: "interview",
    initialState,
    reducers: {
        setCurrentInterview: (state, action) => {
            state.currentInterview = action.payload;
        },
        setCurrentQuestion: (state, action) => {
            state.currentQuestion = action.payload;
        },
        submitAnswerSuccess: (state, action) => {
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
export const { resetInterview, setCurrentInterview, setCurrentQuestion, submitAnswerSuccess } = interviewSlice.actions;
export default interviewSlice.reducer;
