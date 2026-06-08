import React from "react";
import "./Admin_Dashboard.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Admin_Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <div className="admin-dashboard">
      <GlobalMenu />
      <div className="admin-header">
        <h1>🎨 פאנל ניהול</h1>
        <button className="logout-btn" onClick={handleLogout}>התנתק</button>
      </div>

      <div className="admin-cards">
        <Link to="/admin/jobs" className="admin-card">
          <span className="card-icon">🔨</span>
          <h2>עבודות</h2>
          <p>צפה בעבודות לפי תאריך או שבוע</p>
        </Link>

        <Link to="/admin/workers" className="admin-card">
          <span className="card-icon">👷</span>
          <h2>עובדים</h2>
          <p>פרטי כל העובדים</p>
        </Link>

        <Link to="/admin/account" className="admin-card">
          <span className="card-icon">⚙️</span>
          <h2>עריכת חשבון</h2>
          <p>שנה שם משתמש וסיסמא</p>
        </Link>
      </div>
    </div>
  );
}

export default Admin_Dashboard;
