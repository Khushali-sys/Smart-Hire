import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Navigate } from "react-router-dom";
import RegisterForm from "../components/auth/RegisterForm";
import { useAuth } from "../hooks/useAuth";
export default function Register() {
    const { isAuthenticated } = useAuth();
    if (isAuthenticated) {
        return _jsx(Navigate, { to: "/", replace: true });
    }
    return (_jsx("div", { className: "auth-layout", children: _jsxs("div", { className: "auth-panel", children: [_jsxs("div", { className: "auth-hero", children: [_jsx("span", { className: "eyebrow", children: "Candidate Workspace" }), _jsx("h1", { children: "Create your account" }), _jsx("p", { className: "muted", children: "Upload your resume, target a role, and get AI-guided interview practice tailored to your background." }), _jsxs("div", { className: "hero-points", children: [_jsx("span", { children: "Upload one resume" }), _jsx("span", { children: "Select a target role" }), _jsx("span", { children: "Practice like a real interview" })] })] }), _jsxs("div", { className: "card auth-card stack", children: [_jsxs("div", { children: [_jsx("h2", { children: "Get started" }), _jsx("p", { className: "muted", children: "Create your profile and move to sign-in once registration succeeds." })] }), _jsx(RegisterForm, {})] })] }) }));
}
