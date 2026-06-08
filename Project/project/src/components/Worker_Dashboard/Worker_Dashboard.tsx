import React from "react";
import "./Worker_Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Worker_Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="worker-dashboard">
      <GlobalMenu />
      <div className="worker-header">
        <h1>👷 פאנל עובד</h1>
        <button className="logout-btn" onClick={handleLogout}>התנתק</button>
      </div>

      <div className="worker-cards">
        <Link to="/worker/jobs" className="worker-card">
          <span className="card-icon">🔨</span>
          <h2>העבודות שלי</h2>
          <p>צפה בעבודות לשבוע הקרוב או לפי תאריך</p>
        </Link>

        <Link to="/worker/account" className="worker-card">
          <span className="card-icon">⚙️</span>
          <h2>עריכת חשבון</h2>
          <p>שנה שם משתמש וסיסמא</p>
        </Link>
      </div>
    </div>
  );
}

export default Worker_Dashboard;
