import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
export default function Navbar() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    return (_jsx("nav", { className: "navbar", children: _jsxs("div", { className: "navbar-inner", children: [_jsxs(Link, { className: "brand-lockup", to: "/", children: [_jsx("span", { className: "brand-mark", children: "SH" }), _jsx("strong", { children: "SmartHire AI" })] }), _jsxs("div", { className: "navbar-links", children: [_jsx(Link, { to: "/", children: "Dashboard" }), _jsx(Link, { to: "/resume", children: "Resume" }), _jsx(Link, { to: "/interview-prep", children: "Interview" }), _jsx(Link, { to: "/history", children: "History" }), _jsx(Link, { to: "/profile", children: user?.full_name || user?.username || "Profile" }), _jsx("button", { className: "btn-secondary", onClick: () => {
                                logout();
                                navigate("/login");
                            }, type: "button", children: "Logout" })] })] }) }));
}
