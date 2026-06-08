import React, { useEffect, useState } from "react";
import "./Admin_Workers.css";
import { Link } from "react-router-dom";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

interface Worker {
  id: number;
  name: string;
  phone: string;
  role: string;
  email: string;
}

const API = "http://localhost:5056/api/products";

function Admin_Workers() {
  // --- כל העובדים ---
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loadingAll, setLoadingAll] = useState(true);
  const [errorAll, setErrorAll] = useState("");

  // --- חיפוש עובד לפי טלפון ---
  const [searchPhone, setSearchPhone] = useState("");
  const [foundWorker, setFoundWorker] = useState<Worker | null>(null);
  const [searchError, setSearchError] = useState("");
  const [searchLoading, setSearchLoading] = useState(false);

  // --- הוספת עובד ---
  const [addForm, setAddForm] = useState({ name: "", phone: "", role: "", email: "", username: "", password: "" });
  const [addMsg, setAddMsg] = useState("");
  const [addLoading, setAddLoading] = useState(false);

  const fetchAllWorkers = () => {
    setLoadingAll(true);
    fetch(`${API}/workers`)
      .then(res => { if (!res.ok) throw new Error(); return res.json(); })
      .then(data => setWorkers(data))
      .catch(() => setErrorAll("שגיאה בטעינת העובדים"))
      .finally(() => setLoadingAll(false));
  };

  useEffect(() => { fetchAllWorkers(); }, []);

  async function handleSearchWorker(e: React.FormEvent) {
    e.preventDefault();
    setSearchError(""); setFoundWorker(null); setSearchLoading(true);
    try {
      const res = await fetch(`${API}/workers/by-phone/${searchPhone}`);
      if (!res.ok) throw new Error();
      setFoundWorker(await res.json());
    } catch { setSearchError("לא נמצא עובד עם מספר זה"); }
    setSearchLoading(false);
  }

  async function handleFire(workerId: number) {
    if (!window.confirm("האם אתה בטוח שברצונך לפטר עובד זה?")) return;
    try {
      const res = await fetch(`${API}/workers/${workerId}`, { method: "DELETE" });
      if (!res.ok) throw new Error();
      setFoundWorker(null);
      fetchAllWorkers();
    } catch { alert("שגיאה בפיטורין העובד"); }
  }

  async function handleAddWorker(e: React.FormEvent) {
    e.preventDefault();
    setAddMsg(""); setAddLoading(true);
    try {
      const res = await fetch(`${API}/workers`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      if (!res.ok) throw new Error();
      setAddMsg("✅ העובד נוסף בהצלחה");
      setAddForm({ name: "", phone: "", role: "", email: "", username: "", password: "" });
      fetchAllWorkers();
    } catch { setAddMsg("❌ שגיאה בהוספת העובד"); }
    setAddLoading(false);
  }

  return (
    <div className="admin-workers">
      <GlobalMenu />
      <div className="admin-workers-header">
        <Link to="/admin" className="back-btn">← חזרה</Link>
        <h1>👷 ניהול עובדים</h1>
      </div>

      {/* חיפוש עובד לפי טלפון */}
      <section className="aw-section">
        <h2>🔍 חיפוש עובד לפי טלפון</h2>
        <form className="aw-search-form" onSubmit={handleSearchWorker}>
          <input
            type="tel" placeholder="מספר טלפון"
            value={searchPhone} onChange={e => setSearchPhone(e.target.value)} required
          />
          <button type="submit" disabled={searchLoading}>{searchLoading ? "מחפש..." : "חפש"}</button>
        </form>
        {searchError && <p className="aw-error">{searchError}</p>}
        {foundWorker && (
          <div className="aw-result-card">
            <div className="worker-avatar">{foundWorker.name.charAt(0)}</div>
            <div className="aw-result-info">
              <h3>{foundWorker.name}</h3>
              <p>{foundWorker.role}</p>
              <span>📞 {foundWorker.phone}</span>
              <span>✉️ {foundWorker.email}</span>
            </div>
            <button className="fire-btn" onClick={() => handleFire(foundWorker.id)}>פטר עובד 🔴</button>
          </div>
        )}
      </section>

      {/* כל העובדים */}
      <section className="aw-section">
        <h2>📋 כל העובדים</h2>
        {loadingAll && <p className="aw-loading">טוען...</p>}
        {errorAll && <p className="aw-error">{errorAll}</p>}
        {!loadingAll && workers.length === 0 && !errorAll && <p className="aw-empty">אין עובדים</p>}
        {workers.length > 0 && (
          <div className="workers-grid">
            {workers.map(w => (
              <div key={w.id} className="worker-card">
                <div className="worker-avatar">{w.name.charAt(0)}</div>
                <h3>{w.name}</h3>
                <p className="worker-role">{w.role}</p>
                <div className="worker-details">
                  <span>📞 {w.phone}</span>
                  <span>✉️ {w.email}</span>
                </div>
                <button className="fire-btn-small" onClick={() => handleFire(w.id)}>פטר 🔴</button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* הוספת עובד */}
      <section className="aw-section">
        <h2>➕ הוספת עובד חדש</h2>
        <form className="aw-add-form" onSubmit={handleAddWorker}>
          <div className="aw-form-row">
            <input placeholder="שם מלא" value={addForm.name} onChange={e => setAddForm({ ...addForm, name: e.target.value })} required />
            <input placeholder="תפקיד" value={addForm.role} onChange={e => setAddForm({ ...addForm, role: e.target.value })} required />
          </div>
          <div className="aw-form-row">
            <input type="tel" placeholder="טלפון" value={addForm.phone} onChange={e => setAddForm({ ...addForm, phone: e.target.value })} required />
            <input type="email" placeholder="אימייל" value={addForm.email} onChange={e => setAddForm({ ...addForm, email: e.target.value })} required />
          </div>
          <div className="aw-form-row">
            <input placeholder="שם משתמש (להתחברות)" value={addForm.username} onChange={e => setAddForm({ ...addForm, username: e.target.value })} required />
            <input type="password" placeholder="סיסמא ראשונית" value={addForm.password} onChange={e => setAddForm({ ...addForm, password: e.target.value })} required />
          </div>
          {addMsg && <p className={addMsg.startsWith("✅") ? "aw-success" : "aw-error"}>{addMsg}</p>}
          <button type="submit" className="aw-add-btn" disabled={addLoading}>{addLoading ? "שומר..." : "הוסף עובד"}</button>
        </form>
      </section>
    </div>
  );
}

export default Admin_Workers;
