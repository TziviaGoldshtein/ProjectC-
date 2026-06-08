import React, { useState } from "react";
import "./Worker_Jobs.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

interface Job {
  id: number;
  clientName: string;
  phone: string;
  description: string;
  date: string;
  status: string;
}

function Worker_Jobs() {
  const { workerId } = useAuth();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchJobs() {
    if (!fromDate || !toDate) { setError("נא לבחור תאריך התחלה וסיום"); return; }
    setError("");
    setLoading(true);
    try {
      const res = await fetch(
        `https://localhost:7000/api/workers/${workerId}/jobs?from=${fromDate}&to=${toDate}`
      );
      if (!res.ok) throw new Error();
      setJobs(await res.json());
    } catch { setError("שגיאה בטעינת העבודות"); }
    setLoading(false);
  }

  async function fetchThisWeek() {
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`https://localhost:7000/api/workers/${workerId}/jobs/this-week`);
      if (!res.ok) throw new Error();
      setJobs(await res.json());
    } catch { setError("שגיאה בטעינת העבודות"); }
    setLoading(false);
  }

  return (
    <div className="worker-jobs">
      <GlobalMenu />
      <div className="worker-jobs-header">
        <Link to="/worker" className="back-btn">← חזרה</Link>
        <h1>🔨 העבודות שלי</h1>
      </div>

      <div className="jobs-filter">
        <button className="week-btn" onClick={fetchThisWeek}>עבודות לשבוע הקרוב</button>
        <div className="date-range">
          <label>מ:</label>
          <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
          <label>עד:</label>
          <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
          <button onClick={fetchJobs}>חפש</button>
        </div>
      </div>

      {error && <p className="jobs-error">{error}</p>}
      {loading && <p className="jobs-loading">טוען...</p>}

      {jobs.length > 0 && (
        <table className="jobs-table">
          <thead>
            <tr>
              <th>לקוח</th>
              <th>טלפון</th>
              <th>תיאור</th>
              <th>תאריך</th>
              <th>סטטוס</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map(job => (
              <tr key={job.id}>
                <td>{job.clientName}</td>
                <td>{job.phone}</td>
                <td>{job.description}</td>
                <td>{job.date}</td>
                <td><span className={`status-badge ${job.status}`}>{job.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {!loading && jobs.length === 0 && !error && <p className="no-jobs">אין עבודות להצגה</p>}
    </div>
  );
}

export default Worker_Jobs;
