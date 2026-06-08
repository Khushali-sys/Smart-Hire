import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from "react";
import { resumeService } from "../services/resume";
export default function ResumeUpload() {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState(null);
    const [error, setError] = useState(null);
    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!file) {
            setError("Choose a PDF resume first.");
            return;
        }
        setError(null);
        await resumeService.uploadResume(file);
        setMessage("Resume uploaded successfully.");
    };
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack", children: [_jsx("h1", { children: "Upload Resume" }), _jsx("p", { className: "muted", children: "The current build accepts PDF resumes and stores them locally." }), error ? _jsx("div", { className: "error-message", children: error }) : null, message ? _jsx("div", { className: "success-message", children: message }) : null, _jsxs("form", { className: "stack", onSubmit: handleSubmit, children: [_jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "resume", children: "Resume PDF" }), _jsx("input", { id: "resume", type: "file", accept: ".pdf,application/pdf", onChange: (event) => setFile(event.target.files?.[0] ?? null) })] }), _jsx("button", { className: "btn-primary", type: "submit", children: "Upload" })] })] }) }));
}
