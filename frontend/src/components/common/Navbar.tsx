import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link className="brand-lockup" to="/">
          <span className="brand-mark">SH</span>
          <strong>SmartHire AI</strong>
        </Link>
        <div className="navbar-links">
          <Link to="/">Dashboard</Link>
          <Link to="/resume">Resume</Link>
          <Link to="/interview-prep">Interview</Link>
          <Link to="/history">History</Link>
          <Link to="/profile">{user?.full_name || user?.username || "Profile"}</Link>
          <button
            className="btn-secondary"
            onClick={() => {
              logout();
              navigate("/login");
            }}
            type="button"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
