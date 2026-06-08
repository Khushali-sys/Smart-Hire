import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useInterview } from "../hooks/useInterview";
import { resumeService } from "../services/resume";
export default function InterviewPrep() {
    const navigate = useNavigate();
    const { startInterview } = useInterview();
    const [resumes, setResumes] = useState([]);
    const [resumeId, setResumeId] = useState(0);
    const [jobRole, setJobRole] = useState("");
    const [mode, setMode] = useState("text");
    const [totalQuestions, setTotalQuestions] = useState(5);
    useEffect(() => {
        resumeService.listResumes().then((items) => {
            setResumes(items);
            if (items[0]) {
                setResumeId(items[0].id);
            }
        });
    }, []);
    const handleStart = async () => {
        const interview = await startInterview({
            resume_id: resumeId,
            job_role: jobRole,
            mode,
            total_questions: totalQuestions,
        });
        navigate(`/interview/${interview.id}`);
    };
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack section-card", children: [_jsx("span", { className: "eyebrow", children: "Interview Setup" }), _jsx("h1", { children: "Generate a role-specific interview" }), _jsx("p", { className: "muted", children: "We\u2019ll use your analyzed resume and the role you choose to craft focused interview questions." }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "resumeId", children: "Resume" }), _jsx("select", { id: "resumeId", value: resumeId, onChange: (event) => setResumeId(Number(event.target.value)), children: resumes.map((resume) => (_jsx("option", { value: resume.id, children: resume.file_name }, resume.id))) })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "jobRole", children: "Target role" }), _jsx("input", { id: "jobRole", value: jobRole, onChange: (event) => setJobRole(event.target.value) })] }), _jsxs("div", { className: "grid-2", children: [_jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "mode", children: "Mode" }), _jsxs("select", { id: "mode", value: mode, onChange: (event) => setMode(event.target.value), children: [_jsx("option", { value: "text", children: "Text" }), _jsx("option", { value: "voice", children: "Voice" })] })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "totalQuestions", children: "Questions" }), _jsxs("select", { id: "totalQuestions", value: totalQuestions, onChange: (event) => setTotalQuestions(Number(event.target.value)), children: [_jsx("option", { value: 3, children: "3" }), _jsx("option", { value: 5, children: "5" }), _jsx("option", { value: 7, children: "7" })] })] })] }), _jsx("button", { className: "btn-primary", disabled: !resumeId || !jobRole.trim(), onClick: handleStart, type: "button", children: "Start Interview" })] }) }));
}
