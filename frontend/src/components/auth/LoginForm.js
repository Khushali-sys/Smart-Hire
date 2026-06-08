import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
export default function LoginForm() {
    const navigate = useNavigate();
    const { error, isLoading, login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleSubmit = async (event) => {
        event.preventDefault();
        await login({ email, password });
        navigate("/");
    };
    return (_jsxs("form", { className: "stack", onSubmit: handleSubmit, children: [error ? _jsx("div", { className: "error-message", children: error }) : null, _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "email", children: "Email" }), _jsx("input", { id: "email", type: "email", value: email, onChange: (event) => setEmail(event.target.value), required: true })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "password", children: "Password" }), _jsx("input", { id: "password", type: "password", value: password, onChange: (event) => setPassword(event.target.value), required: true })] }), _jsx("button", { className: "btn-primary", disabled: isLoading, type: "submit", children: isLoading ? "Signing in..." : "Sign in" }), _jsxs("div", { className: "muted", children: ["New here? ", _jsx(Link, { to: "/register", children: "Create an account" })] })] }));
}
