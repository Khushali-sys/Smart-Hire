import { Navigate, useLocation } from "react-router-dom";

import LoginForm from "../components/auth/LoginForm";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-layout">
      <div className="auth-panel">
        <div className="auth-hero">
          <span className="eyebrow">Interview Intelligence</span>
          <h1>SmartHire AI</h1>
          <p className="muted">
            Turn your resume into a focused interview plan with role-specific mock questions, scoring, and feedback.
          </p>
          <div className="hero-points">
            <span>Resume-aware questions</span>
            <span>Role-aligned practice</span>
            <span>Professional feedback</span>
          </div>
        </div>
        <div className="card auth-card stack">
          <div>
            <h2>Sign in</h2>
            <p className="muted">Continue to your dashboard and active interview sessions.</p>
          </div>
          {location.state && (location.state as { registered?: boolean }).registered ? (
            <div className="success-message">
              Account created successfully. Sign in to view your dashboard.
            </div>
          ) : null}
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
