import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { feedbackService } from "../services/feedback";
export default function Feedback() {
    const params = useParams();
    const [feedback, setFeedback] = useState(null);
    useEffect(() => {
        const interviewId = Number(params.id);
        if (!Number.isFinite(interviewId)) {
            return;
        }
        feedbackService
            .getFeedback(interviewId)
            .then(setFeedback)
            .catch(async () => {
            const generated = await feedbackService.generateFeedback(interviewId);
            setFeedback(generated);
        });
    }, [params.id]);
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack", children: [_jsx("h1", { children: "Interview Feedback" }), !feedback ? (_jsx("p", { className: "muted", children: "Generating or loading feedback..." })) : (_jsxs(_Fragment, { children: [_jsxs("div", { className: "grid-2", children: [_jsxs("div", { className: "card", children: [_jsx("strong", { children: "Overall" }), _jsx("div", { children: feedback.overall_score })] }), _jsxs("div", { className: "card", children: [_jsx("strong", { children: "Communication" }), _jsx("div", { children: feedback.communication_score })] }), _jsxs("div", { className: "card", children: [_jsx("strong", { children: "Technical" }), _jsx("div", { children: feedback.technical_score })] }), _jsxs("div", { className: "card", children: [_jsx("strong", { children: "Confidence" }), _jsx("div", { children: feedback.confidence_score })] })] }), _jsxs("div", { children: [_jsx("h2", { children: "Strengths" }), _jsx("ul", { children: feedback.strengths.map((item) => (_jsx("li", { children: item }, item))) })] }), _jsxs("div", { children: [_jsx("h2", { children: "Areas for Improvement" }), _jsx("ul", { children: feedback.areas_for_improvement.map((item) => (_jsx("li", { children: item }, item))) })] }), _jsxs("div", { children: [_jsx("h2", { children: "Recommendations" }), _jsx("p", { children: feedback.recommendations })] })] }))] }) }));
}
