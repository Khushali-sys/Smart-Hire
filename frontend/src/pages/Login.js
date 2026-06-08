import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigate, useLocation } from "react-router-dom";
import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";
export default function Login() {
    const location = useLocation();
    const { isAuthenticated } = useAuth();
    if (isAuthenticated) {
        return _jsx(Navigate, { to: "/", replace: true });
    }
    return (_jsx("div", { className: "auth-layout", children: _jsxs("div", { className: "auth-panel", children: [_jsxs("div", { className: "auth-hero", children: [_jsx("span", { className: "eyebrow", children: "Interview Intelligence" }), _jsx("h1", { children: "SmartHire AI" }), _jsx("p", { className: "muted", children: "Turn your resume into a focused interview plan with role-specific mock questions, scoring, and feedback." }), _jsxs("div", { className: "hero-points", children: [_jsx("span", { children: "Resume-aware questions" }), _jsx("span", { children: "Role-aligned practice" }), _jsx("span", { children: "Professional feedback" })] })] }), _jsxs("div", { className: "card auth-card stack", children: [_jsxs("div", { children: [_jsx("h2", { children: "Sign in" }), _jsx("p", { className: "muted", children: "Continue to your dashboard and active interview sessions." })] }), location.state && location.state.registered ? (_jsx("div", { className: "success-message", children: "Account created successfully. Sign in to view your dashboard." })) : null, _jsx(LoginForm, {})] })] }) }));
}
