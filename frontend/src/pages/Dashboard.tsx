import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import { resumeService } from "../services/resume";
import { Resume } from "../types/interview";

export default function Dashboard() {
  const { user } = useAuth();
  const [resumes, setResumes] = useState<Resume[]>([]);

  useEffect(() => {
    resumeService.listResumes().then(setResumes).catch(() => setResumes([]));
  }, []);

  return (
    <div className="page-shell stack">
      <section className="hero-card">
        <div className="hero-copy">
          <span className="eyebrow">Dashboard</span>
          <h1>Welcome back, {user?.full_name || user?.username || "Candidate"}</h1>
          <p>
            Build a sharper interview story with resume-aware practice sessions, role-fit questions, and feedback that
            sounds like it came from a thoughtful recruiter panel.
          </p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/resume">
              Analyze Resume
            </Link>
            <Link className="btn-secondary" to="/interview-prep">
              Start Mock Interview
            </Link>
          </div>
        </div>
        <div className="hero-metrics">
          <div className="metric-card">
            <span>Resumes</span>
            <strong>{resumes.length}</strong>
          </div>
          <div className="metric-card">
            <span>Primary Goal</span>
            <strong>{resumes[0]?.target_roles?.[0] || "Set target role"}</strong>
          </div>
        </div>
      </section>
      <div className="feature-grid">
        <Link className="feature-card" to="/resume">
          <span className="feature-tag">Step 1</span>
          <h2>Upload Resume</h2>
          <p className="muted">Parse your skills, projects, and role-fit signals from your latest resume.</p>
        </Link>
        <Link className="feature-card" to="/interview-prep">
          <span className="feature-tag">Step 2</span>
          <h2>Generate Interview</h2>
          <p className="muted">Create AI-led questions grounded in your profile and the role you want.</p>
        </Link>
        <Link className="feature-card" to="/history">
          <span className="feature-tag">Step 3</span>
          <h2>Review Progress</h2>
          <p className="muted">Track performance and revisit feedback from previous interview sessions.</p>
        </Link>
      </div>
      <div className="card stack section-card">
        <h2>Your Resumes</h2>
        {resumes.length === 0 ? (
          <p className="muted">No resumes uploaded yet.</p>
        ) : (
          <div className="resume-grid">
            {resumes.map((resume) => (
              <div className="resume-card" key={resume.id}>
                <strong>{resume.file_name}</strong>
                <div className="muted">Experience: {resume.experience_years || 0} years</div>
                <div className="chip-row">
                  {(resume.skills.length ? resume.skills : ["Awaiting analysis"]).slice(0, 5).map((skill) => (
                    <span className="chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
