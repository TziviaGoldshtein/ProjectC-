import React, { useState } from "react";
import "./Admin_Account.css";
import { Link } from "react-router-dom";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Admin_Account() {
  const [username, setUsername] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const res = await fetch("https://localhost:7000/api/auth/update", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, oldPassword, newPassword }),
      });
      if (!res.ok) throw new Error();
      setIsError(false);
      setMessage("הפרטים עודכנו בהצלחה ✅");
      setOldPassword("");
      setNewPassword("");
    } catch {
      setIsError(true);
      setMessage("שגיאה בעדכון הפרטים. בדוק את הסיסמא הישנה");
    }
    setLoading(false);
  }

  return (
    <div className="admin-account">
      <GlobalMenu />
      <div className="account-header">
        <Link to="/admin" className="back-btn">← חזרה</Link>
        <h1>⚙️ עריכת חשבון</h1>
      </div>

      <div className="account-card">
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>שם משתמש חדש</label>
            <input
              type="text"
              placeholder="הזן שם משתמש חדש"
              value={username}
              onChange={e => setUsername(e.target.value)}
            />
          </div>
          <div className="input-group">
            <label>סיסמא ישנה</label>
            <input
              type="password"
              placeholder="הזן סיסמא ישנה"
              value={oldPassword}
              onChange={e => setOldPassword(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>סיסמא חדשה</label>
            <input
              type="password"
              placeholder="הזן סיסמא חדשה"
              value={newPassword}
              onChange={e => setNewPassword(e.target.value)}
            />
          </div>
          {message && <p className={isError ? "msg error" : "msg success"}>{message}</p>}
          <button type="submit" disabled={loading}>
            {loading ? "שומר..." : "שמור שינויים"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Admin_Account;
