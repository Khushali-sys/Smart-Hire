import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import authReducer from "./authSlice";
import feedbackReducer from "./feedbackSlice";
import interviewReducer from "./interviewSlice";
export const store = configureStore({
    reducer: {
        auth: authReducer,
        interview: interviewReducer,
        feedback: feedbackReducer,
    },
});
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
