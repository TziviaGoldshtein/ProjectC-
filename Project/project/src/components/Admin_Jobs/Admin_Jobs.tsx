import React, { useState } from "react";
import "./Admin_Jobs.css";
import { Link } from "react-router-dom";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

interface Job {
  id: number;
  clientName: string;
  phone: string;
  description: string;
  date: string;
  arrivalTime: string;
  endTime: string;
  amount: number;
  status: string;
}

interface Worker {
  id: number;
  name: string;
  phone: string;
  role: string;
}

interface Client {
  id: number;
  name: string;
  phone: string;
  email: string;
  address: string;
}

const API = "http://localhost:5056/api/products";

function Admin_Jobs() {
  // --- שליפת עבודות לפי תאריך ---
  const [jobs, setJobs] = useState<Job[]>([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [jobsLoading, setJobsLoading] = useState(false);
  const [jobsError, setJobsError] = useState("");

  // --- עבודה נבחרת לניהול עובדים ---
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobWorkers, setJobWorkers] = useState<Worker[]>([]);
  const [jobWorkersLoading, setJobWorkersLoading] = useState(false);
  const [addWorkerPhone, setAddWorkerPhone] = useState("");
  const [jobWorkerMsg, setJobWorkerMsg] = useState("");

  // --- הוספת עבודה ---
  const [addJobForm, setAddJobForm] = useState({
    clientName: "", phone: "", description: "",
    date: "", arrivalTime: "", endTime: "", amount: ""
  });
  const [addJobMsg, setAddJobMsg] = useState("");
  const [addJobLoading, setAddJobLoading] = useState(false);

  // --- חיפוש לקוח לפי טלפון ---
  const [clientPhone, setClientPhone] = useState("");
  const [foundClient, setFoundClient] = useState<Client | null>(null);
  const [clientError, setClientError] = useState("");
  const [clientLoading, setClientLoading] = useState(false);

  // --- עבודות של עובד לפי טלפון ---
  const [workerPhone, setWorkerPhone] = useState("");
  const [workerJobs, setWorkerJobs] = useState<Job[]>([]);
  const [workerJobsError, setWorkerJobsError] = useState("");
  const [workerJobsLoading, setWorkerJobsLoading] = useState(false);

  // ---- שליפת עבודות ----
  async function fetchJobs() {
    if (!fromDate || !toDate) { setJobsError("נא לבחור תאריך התחלה וסיום"); return; }
    setJobsError(""); setJobsLoading(true);
    try {
      const res = await fetch(`${API}/jobs?from=${fromDate}&to=${toDate}`);
      if (!res.ok) throw new Error();
      setJobs(await res.json());
    } catch { setJobsError("שגיאה בטעינת העבודות"); }
    setJobsLoading(false);
  }

  async function fetchThisWeek() {
    setJobsError(""); setJobsLoading(true);
    try {
      const res = await fetch(`${API}/jobs/this-week`);
      if (!res.ok) throw new Error();
      setJobs(await res.json());
    } catch { setJobsError("שגיאה בטעינת העבודות"); }
    setJobsLoading(false);
  }

  // ---- ניהול עובדים בעבודה ----
  async function openJobWorkers(job: Job) {
    setSelectedJob(job); setJobWorkerMsg(""); setJobWorkersLoading(true);
    try {
      const res = await fetch(`${API}/jobs/${job.id}/workers`);
      if (!res.ok) throw new Error();
      setJobWorkers(await res.json());
    } catch { setJobWorkerMsg("שגיאה בטעינת עובדי העבודה"); }
    setJobWorkersLoading(false);
  }

  async function handleAddWorkerToJob(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedJob) return;
    setJobWorkerMsg("");
    try {
      const res = await fetch(`${API}/jobs/${selectedJob.id}/workers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: addWorkerPhone }),
      });
      if (!res.ok) throw new Error();
      setJobWorkerMsg("✅ העובד נוסף לעבודה");
      setAddWorkerPhone("");
      openJobWorkers(selectedJob);
    } catch { setJobWorkerMsg("❌ שגיאה - בדוק שמספר הטלפון נכון"); }
  }

  async function handleRemoveWorkerFromJob(workerId: number) {
    if (!selectedJob) return;
    try {
      const res = await fetch(`${API}/jobs/${selectedJob.id}/workers/${workerId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setJobWorkers(prev => prev.filter(w => w.id !== workerId));
    } catch { setJobWorkerMsg("❌ שגיאה בהסרת העובד"); }
  }

  // ---- הוספת עבודה ----
  async function handleAddJob(e: React.FormEvent) {
    e.preventDefault();
    setAddJobMsg(""); setAddJobLoading(true);
    try {
      const res = await fetch(`${API}/jobs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...addJobForm, amount: Number(addJobForm.amount) }),
      });
      if (!res.ok) throw new Error();
      setAddJobMsg("✅ העבודה נוספה בהצלחה");
      setAddJobForm({ clientName: "", phone: "", description: "", date: "", arrivalTime: "", endTime: "", amount: "" });
    } catch { setAddJobMsg("❌ שגיאה בהוספת העבודה"); }
    setAddJobLoading(false);
  }

  // ---- חיפוש לקוח ----
  async function handleSearchClient(e: React.FormEvent) {
    e.preventDefault();
    setClientError(""); setFoundClient(null); setClientLoading(true);
    try {
      const res = await fetch(`${API}/clients/by-phone/${clientPhone}`);
      if (!res.ok) throw new Error();
      setFoundClient(await res.json());
    } catch { setClientError("לא נמצא לקוח עם מספר זה"); }
    setClientLoading(false);
  }

  // ---- עבודות עובד לפי טלפון ----
  async function handleWorkerJobs(e: React.FormEvent) {
    e.preventDefault();
    setWorkerJobsError(""); setWorkerJobs([]); setWorkerJobsLoading(true);
    try {
      const res = await fetch(`${API}/workers/by-phone/${workerPhone}/jobs`);
      if (!res.ok) throw new Error();
      setWorkerJobs(await res.json());
    } catch { setWorkerJobsError("לא נמצאו עבודות עבור מספר זה"); }
    setWorkerJobsLoading(false);
  }

  return (
    <div className="admin-jobs">
      <GlobalMenu />
      <div className="admin-jobs-header">
        <Link to="/admin" className="back-btn">← חזרה</Link>
        <h1>🔨 ניהול עבודות</h1>
      </div>

      {/* שליפת עבודות לפי תאריך */}
      <section className="aj-section">
        <h2>📅 עבודות לפי תאריך</h2>
        <div className="aj-filter">
          <button className="week-btn" onClick={fetchThisWeek}>שבוע קרוב</button>
          <div className="date-range">
            <label>מ:</label>
            <input type="date" value={fromDate} onChange={e => setFromDate(e.target.value)} />
            <label>עד:</label>
            <input type="date" value={toDate} onChange={e => setToDate(e.target.value)} />
            <button onClick={fetchJobs}>חפש</button>
          </div>
        </div>
        {jobsError && <p className="aj-error">{jobsError}</p>}
        {jobsLoading && <p className="aj-loading">טוען...</p>}
        {jobs.length > 0 && (
          <table className="jobs-table">
            <thead>
              <tr>
                <th>לקוח</th><th>טלפון</th><th>תיאור</th>
                <th>תאריך</th><th>שעת הגעה</th><th>שעת סיום</th>
                <th>סכום</th><th>סטטוס</th><th>עובדים</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map(job => (
                <tr key={job.id}>
                  <td>{job.clientName}</td>
                  <td>{job.phone}</td>
                  <td>{job.description}</td>
                  <td>{job.date}</td>
                  <td>{job.arrivalTime}</td>
                  <td>{job.endTime}</td>
                  <td>₪{job.amount}</td>
                  <td><span className={`status-badge ${job.status}`}>{job.status}</span></td>
                  <td>
                    <button className="manage-btn" onClick={() => openJobWorkers(job)}>ניהול עובדים</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!jobsLoading && jobs.length === 0 && !jobsError && <p className="aj-empty">אין עבודות להצגה</p>}
      </section>

      {/* ניהול עובדים בעבודה */}
      {selectedJob && (
        <section className="aj-section">
          <h2>👷 עובדים בעבודה: {selectedJob.clientName} ({selectedJob.date})</h2>
          {jobWorkersLoading && <p className="aj-loading">טוען...</p>}
          {jobWorkers.length > 0 && (
            <div className="job-workers-list">
              {jobWorkers.map(w => (
                <div key={w.id} className="job-worker-row">
                  <span>{w.name} — {w.role} — {w.phone}</span>
                  <button className="remove-btn" onClick={() => handleRemoveWorkerFromJob(w.id)}>הסר ✖</button>
                </div>
              ))}
            </div>
          )}
          {!jobWorkersLoading && jobWorkers.length === 0 && <p className="aj-empty">אין עובדים משובצים</p>}
          <form className="aj-inline-form" onSubmit={handleAddWorkerToJob}>
            <input
              type="tel" placeholder="טלפון עובד להוספה"
              value={addWorkerPhone} onChange={e => setAddWorkerPhone(e.target.value)} required
            />
            <button type="submit">הוסף עובד</button>
          </form>
          {jobWorkerMsg && <p className={jobWorkerMsg.startsWith("✅") ? "aj-success" : "aj-error"}>{jobWorkerMsg}</p>}
          <button className="close-btn" onClick={() => setSelectedJob(null)}>סגור</button>
        </section>
      )}

      {/* הוספת עבודה */}
      <section className="aj-section">
        <h2>➕ הוספת עבודה חדשה</h2>
        <form className="aj-add-form" onSubmit={handleAddJob}>
          <div className="aj-form-row">
            <input placeholder="שם לקוח" value={addJobForm.clientName} onChange={e => setAddJobForm({ ...addJobForm, clientName: e.target.value })} required />
            <input type="tel" placeholder="טלפון לקוח" value={addJobForm.phone} onChange={e => setAddJobForm({ ...addJobForm, phone: e.target.value })} required />
          </div>
          <div className="aj-form-row">
            <input placeholder="תיאור העבודה" value={addJobForm.description} onChange={e => setAddJobForm({ ...addJobForm, description: e.target.value })} required />
            <input type="number" placeholder="סכום (₪)" value={addJobForm.amount} onChange={e => setAddJobForm({ ...addJobForm, amount: e.target.value })} required />
          </div>
          <div className="aj-form-row">
            <div className="aj-field"><label>תאריך</label><input type="date" value={addJobForm.date} onChange={e => setAddJobForm({ ...addJobForm, date: e.target.value })} required /></div>
            <div className="aj-field"><label>שעת הגעה</label><input type="time" value={addJobForm.arrivalTime} onChange={e => setAddJobForm({ ...addJobForm, arrivalTime: e.target.value })} required /></div>
            <div className="aj-field"><label>שעת סיום משוערת</label><input type="time" value={addJobForm.endTime} onChange={e => setAddJobForm({ ...addJobForm, endTime: e.target.value })} required /></div>
          </div>
          {addJobMsg && <p className={addJobMsg.startsWith("✅") ? "aj-success" : "aj-error"}>{addJobMsg}</p>}
          <button type="submit" className="aj-add-btn" disabled={addJobLoading}>{addJobLoading ? "שומר..." : "הוסף עבודה"}</button>
        </form>
      </section>

      {/* חיפוש לקוח לפי טלפון */}
      <section className="aj-section">
        <h2>🔍 חיפוש לקוח לפי טלפון</h2>
        <form className="aj-inline-form" onSubmit={handleSearchClient}>
          <input type="tel" placeholder="מספר טלפון" value={clientPhone} onChange={e => setClientPhone(e.target.value)} required />
          <button type="submit" disabled={clientLoading}>{clientLoading ? "מחפש..." : "חפש"}</button>
        </form>
        {clientError && <p className="aj-error">{clientError}</p>}
        {foundClient && (
          <div className="aj-result-card">
            <h3>{foundClient.name}</h3>
            <span>📞 {foundClient.phone}</span>
            <span>✉️ {foundClient.email}</span>
            <span>📍 {foundClient.address}</span>
          </div>
        )}
      </section>

      {/* עבודות של עובד לפי טלפון */}
      <section className="aj-section">
        <h2>📋 עבודות של עובד לפי טלפון</h2>
        <form className="aj-inline-form" onSubmit={handleWorkerJobs}>
          <input type="tel" placeholder="מספר טלפון עובד" value={workerPhone} onChange={e => setWorkerPhone(e.target.value)} required />
          <button type="submit" disabled={workerJobsLoading}>{workerJobsLoading ? "מחפש..." : "שלוף עבודות"}</button>
        </form>
        {workerJobsError && <p className="aj-error">{workerJobsError}</p>}
        {workerJobs.length > 0 && (
          <table className="jobs-table" style={{ marginTop: "16px" }}>
            <thead>
              <tr><th>לקוח</th><th>תיאור</th><th>תאריך</th><th>שעת הגעה</th><th>סכום</th><th>סטטוס</th></tr>
            </thead>
            <tbody>
              {workerJobs.map(job => (
                <tr key={job.id}>
                  <td>{job.clientName}</td>
                  <td>{job.description}</td>
                  <td>{job.date}</td>
                  <td>{job.arrivalTime}</td>
                  <td>₪{job.amount}</td>
                  <td><span className={`status-badge ${job.status}`}>{job.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default Admin_Jobs;
