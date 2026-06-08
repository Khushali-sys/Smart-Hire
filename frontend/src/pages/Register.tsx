import { Navigate } from "react-router-dom";

import RegisterForm from "../components/auth/RegisterForm";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="auth-layout">
      <div className="auth-panel">
        <div className="auth-hero">
          <span className="eyebrow">Candidate Workspace</span>
          <h1>Create your account</h1>
          <p className="muted">
            Upload your resume, target a role, and get AI-guided interview practice tailored to your background.
          </p>
          <div className="hero-points">
            <span>Upload one resume</span>
            <span>Select a target role</span>
            <span>Practice like a real interview</span>
          </div>
        </div>
        <div className="card auth-card stack">
          <div>
            <h2>Get started</h2>
            <p className="muted">Create your profile and move to sign-in once registration succeeds.</p>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
