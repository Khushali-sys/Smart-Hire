import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useInterview } from "../hooks/useInterview";
import { resumeService } from "../services/resume";
import { Resume } from "../types/interview";

export default function InterviewPrep() {
  const navigate = useNavigate();
  const { startInterview } = useInterview();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [resumeId, setResumeId] = useState<number>(0);
  const [jobRole, setJobRole] = useState("");
  const [mode, setMode] = useState<"text" | "voice">("text");
  const [totalQuestions, setTotalQuestions] = useState(5);

  useEffect(() => {
    resumeService.listResumes().then((items) => {
      setResumes(items);
      if (items[0]) {
        setResumeId(items[0].id);
      }
    });
  }, []);

  const handleStart = async () => {
    const interview = await startInterview({
      resume_id: resumeId,
      job_role: jobRole,
      mode,
      total_questions: totalQuestions,
    });
    navigate(`/interview/${interview.id}`);
  };

  return (
    <div className="page-shell">
      <div className="card stack section-card">
        <span className="eyebrow">Interview Setup</span>
        <h1>Generate a role-specific interview</h1>
        <p className="muted">
          We’ll use your analyzed resume and the role you choose to craft focused interview questions.
        </p>
        <div className="field">
          <label htmlFor="resumeId">Resume</label>
          <select id="resumeId" value={resumeId} onChange={(event) => setResumeId(Number(event.target.value))}>
            {resumes.map((resume) => (
              <option key={resume.id} value={resume.id}>
                {resume.file_name}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor="jobRole">Target role</label>
          <input id="jobRole" value={jobRole} onChange={(event) => setJobRole(event.target.value)} />
        </div>
        <div className="grid-2">
          <div className="field">
            <label htmlFor="mode">Mode</label>
            <select id="mode" value={mode} onChange={(event) => setMode(event.target.value as "text" | "voice")}>
              <option value="text">Text</option>
              <option value="voice">Voice</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="totalQuestions">Questions</label>
            <select
              id="totalQuestions"
              value={totalQuestions}
              onChange={(event) => setTotalQuestions(Number(event.target.value))}
            >
              <option value={3}>3</option>
              <option value={5}>5</option>
              <option value={7}>7</option>
            </select>
          </div>
        </div>
        <button className="btn-primary" disabled={!resumeId || !jobRole.trim()} onClick={handleStart} type="button">
          Start Interview
        </button>
      </div>
    </div>
  );
}
