import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Navbar from "./components/common/Navbar";
import LoadingSpinner from "./components/common/LoadingSpinner";
import Dashboard from "./pages/Dashboard";
import Feedback from "./pages/Feedback";
import History from "./pages/History";
import Interview from "./pages/Interview";
import InterviewPrep from "./pages/InterviewPrep";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Register from "./pages/Register";
import ResumeUpload from "./pages/ResumeUpload";
import { useAppSelector } from "./store/store";
function App() {
    const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
    useEffect(() => {
        document.title = "SmartHire AI";
    }, []);
    if (isLoading) {
        return _jsx(LoadingSpinner, {});
    }
    return (_jsxs(BrowserRouter, { children: [isAuthenticated ? _jsx(Navbar, {}) : null, _jsxs(Routes, { children: [_jsx(Route, { path: "/login", element: _jsx(Login, {}) }), _jsx(Route, { path: "/register", element: _jsx(Register, {}) }), _jsx(Route, { path: "/", element: _jsx(ProtectedRoute, { children: _jsx(Dashboard, {}) }) }), _jsx(Route, { path: "/resume", element: _jsx(ProtectedRoute, { children: _jsx(ResumeUpload, {}) }) }), _jsx(Route, { path: "/interview-prep", element: _jsx(ProtectedRoute, { children: _jsx(InterviewPrep, {}) }) }), _jsx(Route, { path: "/interview/:id", element: _jsx(ProtectedRoute, { children: _jsx(Interview, {}) }) }), _jsx(Route, { path: "/feedback/:id", element: _jsx(ProtectedRoute, { children: _jsx(Feedback, {}) }) }), _jsx(Route, { path: "/history", element: _jsx(ProtectedRoute, { children: _jsx(History, {}) }) }), _jsx(Route, { path: "/profile", element: _jsx(ProtectedRoute, { children: _jsx(Profile, {}) }) }), _jsx(Route, { path: "*", element: _jsx(Navigate, { to: isAuthenticated ? "/" : "/login", replace: true }) })] })] }));
}
export default App;
