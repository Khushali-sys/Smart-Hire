import { FormEvent, useState } from "react";

import { resumeService } from "../services/resume";

export default function ResumeUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!file) {
      setError("Choose a PDF resume first.");
      return;
    }
    setError(null);
    await resumeService.uploadResume(file);
    setMessage("Resume uploaded successfully.");
  };

  return (
    <div className="page-shell">
      <div className="card stack">
        <h1>Upload Resume</h1>
        <p className="muted">The current build accepts PDF resumes and stores them locally.</p>
        {error ? <div className="error-message">{error}</div> : null}
        {message ? <div className="success-message">{message}</div> : null}
        <form className="stack" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="resume">Resume PDF</label>
            <input
              id="resume"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(event) => setFile(event.target.files?.[0] ?? null)}
            />
          </div>
          <button className="btn-primary" type="submit">
            Upload
          </button>
        </form>
      </div>
    </div>
  );
}
