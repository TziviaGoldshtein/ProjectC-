import React, { useState } from "react";
import "./Log_In.css";
import GlobalMenu from "../GlobalMenu/GlobalMenu";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Log_In() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login, userRole } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const result = await login(name, password);
    setLoading(false);
    if (result === "admin") {
      navigate("/admin");
    } else if (result === "worker") {
      navigate("/worker");
    } else if (result === "customer") {
      navigate("/Home_Page");
    } else {
      setError("שם משתמש או סיסמא שגויים");
    }
  }

  return (
    <div className="Log_In">
      <GlobalMenu />
      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-logo">🎨</div>
          <h2>ברוכים הבאים</h2>
          <p className="login-subtitle">התחברו לחשבונכם</p>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label>שם משתמש</label>
              <input type="text" placeholder="הזן שם משתמש" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="input-group">
              <label>סיסמא</label>
              <input type="password" placeholder="הזן סיסמא" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="login-error">{error}</p>}
            <button type="submit" disabled={loading}>
              {loading ? "מתחבר..." : "התחבר"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Log_In;