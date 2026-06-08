import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  return (
    <div className="page-shell">
      <div className="card stack">
        <h1>Profile</h1>
        <div><strong>Name:</strong> {user?.full_name || "-"}</div>
        <div><strong>Username:</strong> {user?.username || "-"}</div>
        <div><strong>Email:</strong> {user?.email || "-"}</div>
        <button
          className="btn-danger"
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
  );
}
