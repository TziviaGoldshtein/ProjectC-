import React, { useState } from "react";
import "./GlobalMenu.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function GlobalMenu() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAdmin, logout } = useAuth();
  
  React.useEffect(() => {
    console.log("GlobalMenu render - isAdmin:", isAdmin);
  }, [isAdmin]);

  return (
    <>
      <button className="global-menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        ☰
      </button>

      {isMenuOpen && (
        <div className="global-side-menu">
          <button className="global-close-button" onClick={() => setIsMenuOpen(false)}>×</button>
          <nav>
            <Link to="/Home_Page" onClick={() => setIsMenuOpen(false)}>דף הבית</Link>
            <Link to="/About_Page" onClick={() => setIsMenuOpen(false)}>אודות</Link>
            <Link to="/Projects_Page" onClick={() => setIsMenuOpen(false)}>הפרוייקטים שלנו</Link>
            <Link to="/Recommendations_Page" onClick={() => setIsMenuOpen(false)}>המלצות חמות</Link>
            <Link to="/Rating_Page" onClick={() => setIsMenuOpen(false)}>דרג אותנו</Link>
            <Link to="/Contact_Page" onClick={() => setIsMenuOpen(false)}>צור קשר</Link>
            <Link to="/Log_In" onClick={() => setIsMenuOpen(false)}>התחברות</Link>
            {isAdmin && (
              <>
                <hr className="menu-divider" />
                <Link to="/admin" onClick={() => setIsMenuOpen(false)}>פאנל ניהול</Link>
                <Link to="/admin/jobs" onClick={() => setIsMenuOpen(false)}>עבודות</Link>
                <Link to="/admin/workers" onClick={() => setIsMenuOpen(false)}>עובדים</Link>
                <Link to="/admin/account" onClick={() => setIsMenuOpen(false)}>עריכת חשבון</Link>
                <button className="menu-logout" onClick={() => { logout(); setIsMenuOpen(false); }}>התנתק</button>
              </>
            )}
          </nav>
        </div>
      )}
    </>
  );
}

export default GlobalMenu;
