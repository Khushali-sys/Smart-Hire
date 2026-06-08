import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { interviewService } from "../services/interview";
import { InterviewHistoryItem } from "../types/interview";

export default function History() {
  const [items, setItems] = useState<InterviewHistoryItem[]>([]);

  useEffect(() => {
    interviewService.getInterviewHistory().then(setItems).catch(() => setItems([]));
  }, []);

  return (
    <div className="page-shell">
      <div className="card stack">
        <h1>Interview History</h1>
        {items.length === 0 ? (
          <p className="muted">No interviews yet.</p>
        ) : (
          <div className="list">
            {items.map((item) => (
              <div className="card" key={item.id}>
                <strong>{item.job_role}</strong>
                <div className="muted">
                  {item.mode} mode, {item.status}
                </div>
                <Link to={`/feedback/${item.id}`}>Open feedback</Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
