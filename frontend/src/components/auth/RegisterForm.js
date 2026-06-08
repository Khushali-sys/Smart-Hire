import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
export default function RegisterForm() {
    const navigate = useNavigate();
    const { error, isLoading, register } = useAuth();
    const [form, setForm] = useState({
        email: "",
        username: "",
        full_name: "",
        password: "",
    });
    const handleSubmit = async (event) => {
        event.preventDefault();
        await register(form);
        navigate("/login", {
            replace: true,
            state: {
                registered: true,
                email: form.email,
            },
        });
    };
    return (_jsxs("form", { className: "stack", onSubmit: handleSubmit, children: [error ? _jsx("div", { className: "error-message", children: error }) : null, _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "email", children: "Email" }), _jsx("input", { id: "email", type: "email", value: form.email, onChange: (event) => setForm({ ...form, email: event.target.value }), required: true })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "username", children: "Username" }), _jsx("input", { id: "username", value: form.username, onChange: (event) => setForm({ ...form, username: event.target.value }), required: true })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "full_name", children: "Full name" }), _jsx("input", { id: "full_name", value: form.full_name, onChange: (event) => setForm({ ...form, full_name: event.target.value }) })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "password", children: "Password" }), _jsx("input", { id: "password", type: "password", minLength: 8, value: form.password, onChange: (event) => setForm({ ...form, password: event.target.value }), required: true })] }), _jsx("button", { className: "btn-primary", disabled: isLoading, type: "submit", children: isLoading ? "Creating..." : "Create account" }), _jsxs("div", { className: "muted", children: ["Already have an account? ", _jsx(Link, { to: "/login", children: "Sign in" })] })] }));
}
