import { jsxs as _jsxs, jsx as _jsx } from "react/jsx-runtime";
import { useState } from "react";
export default function QuestionDisplay({ question, questionNumber, totalQuestions, onAnswer, isLoading, }) {
    const [answer, setAnswer] = useState("");
    return (_jsxs("div", { className: "card stack", children: [_jsxs("div", { children: [_jsxs("strong", { children: ["Question ", questionNumber, " of ", totalQuestions] }), _jsx("p", { children: question.question_text })] }), _jsx("textarea", { rows: 6, value: answer, onChange: (event) => setAnswer(event.target.value) }), _jsx("button", { className: "btn-primary", disabled: isLoading || !answer.trim(), onClick: () => {
                    onAnswer(answer);
                    setAnswer("");
                }, type: "button", children: isLoading ? "Submitting..." : "Submit Answer" })] }));
}
