import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useInterview } from "../hooks/useInterview";
export default function Interview() {
    const navigate = useNavigate();
    const params = useParams();
    const interviewId = Number(params.id);
    const { currentQuestion, currentInterview, loadCurrentQuestion, submitAnswer } = useInterview();
    const [answer, setAnswer] = useState("");
    useEffect(() => {
        if (Number.isFinite(interviewId)) {
            loadCurrentQuestion(interviewId).catch(() => undefined);
        }
    }, [interviewId, loadCurrentQuestion]);
    const handleSubmit = async () => {
        if (!currentQuestion) {
            return;
        }
        const result = await submitAnswer(interviewId, {
            question_id: currentQuestion.id,
            answer_text: answer,
        });
        setAnswer("");
        if (result.interview_completed) {
            navigate(`/feedback/${interviewId}`);
            return;
        }
        await loadCurrentQuestion(interviewId);
    };
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack section-card", children: [_jsx("span", { className: "eyebrow", children: "Live Session" }), _jsx("h1", { children: currentInterview?.job_role || "Interview" }), _jsxs("div", { className: "progress-shell", children: [_jsxs("div", { className: "progress-label", children: [_jsx("span", { children: "Interview Progress" }), _jsxs("strong", { children: [currentQuestion?.question_number || 1, " / ", currentInterview?.total_questions ?? "?"] })] }), _jsx("div", { className: "progress-track", children: _jsx("div", { className: "progress-fill", style: {
                                    width: `${(((currentQuestion?.question_number || 1) - 1) / (currentInterview?.total_questions || 1)) * 100}%`,
                                } }) })] }), currentQuestion ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "question-panel", children: [_jsxs("div", { className: "question-meta", children: [_jsx("span", { className: "chip", children: currentQuestion.category || "general" }), _jsx("span", { className: "chip", children: currentQuestion.difficulty_level || "medium" })] }), _jsxs("strong", { children: ["Question ", currentQuestion.question_number, " of ", currentInterview?.total_questions ?? "?"] }), _jsx("p", { children: currentQuestion.question_text })] }), _jsxs("div", { className: "field", children: [_jsx("label", { htmlFor: "answer", children: "Your answer" }), _jsx("textarea", { id: "answer", rows: 6, value: answer, onChange: (event) => setAnswer(event.target.value) })] }), _jsx("button", { className: "btn-primary", disabled: !answer.trim(), onClick: handleSubmit, type: "button", children: "Submit Answer" })] })) : (_jsx("p", { className: "muted", children: "Loading current question..." }))] }) }));
}
