import logoImage from '../../image/logoImage.png';
import React from "react";
import "./Enter_Page.css";
import { Link, useNavigate } from "react-router-dom";

function Enter_Page() {
  const navigate = useNavigate();

  return (
    <div className="Enter_Page" style={{
      backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${logoImage})`
    }}>
      <h1 className='title'>בונים ומחדשים את מרחב המגורים שלכם</h1>
      <p className="subtitle">
        למעלה מ-10 שנות ניסיון בכל עבודות הבנייה והשיפוצים - גבס, בנייה, חשמל, אינסטלציה, צבע וסיוד ברמת גימור ללא פשרות.
      </p>
      <button onClick={() => navigate("/Home_Page")}>
        כניסה לאתר
      </button>
    </div>
  );
}

export default Enter_Page;