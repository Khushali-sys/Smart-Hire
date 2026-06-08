import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function LoadingSpinner() {
    return (_jsx("div", { className: "spinner-wrap", children: _jsxs("div", { className: "stack", style: { justifyItems: "center" }, children: [_jsx("div", { className: "spinner" }), _jsx("div", { className: "muted", children: "Loading..." })] }) }));
}
