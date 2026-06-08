import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { interviewService } from "../services/interview";
export default function History() {
    const [items, setItems] = useState([]);
    useEffect(() => {
        interviewService.getInterviewHistory().then(setItems).catch(() => setItems([]));
    }, []);
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack", children: [_jsx("h1", { children: "Interview History" }), items.length === 0 ? (_jsx("p", { className: "muted", children: "No interviews yet." })) : (_jsx("div", { className: "list", children: items.map((item) => (_jsxs("div", { className: "card", children: [_jsx("strong", { children: item.job_role }), _jsxs("div", { className: "muted", children: [item.mode, " mode, ", item.status] }), _jsx(Link, { to: `/feedback/${item.id}`, children: "Open feedback" })] }, item.id))) }))] }) }));
}
