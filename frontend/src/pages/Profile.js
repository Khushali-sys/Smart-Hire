import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
export default function Profile() {
    const navigate = useNavigate();
    const { logout, user } = useAuth();
    return (_jsx("div", { className: "page-shell", children: _jsxs("div", { className: "card stack", children: [_jsx("h1", { children: "Profile" }), _jsxs("div", { children: [_jsx("strong", { children: "Name:" }), " ", user?.full_name || "-"] }), _jsxs("div", { children: [_jsx("strong", { children: "Username:" }), " ", user?.username || "-"] }), _jsxs("div", { children: [_jsx("strong", { children: "Email:" }), " ", user?.email || "-"] }), _jsx("button", { className: "btn-danger", onClick: () => {
                        logout();
                        navigate("/login");
                    }, type: "button", children: "Logout" })] }) }));
}
