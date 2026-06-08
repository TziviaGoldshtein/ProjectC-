import React from "react";
import "./About_Page.css";
import { useNavigate } from "react-router-dom";
import ImageAbut from "../../image/ImageAbut.png";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function About_Page() {
  const navigate = useNavigate();

  return (
    <div className="About_Page">
      <GlobalMenu />
      <section className="hero-section">
        <h1>נעים להכיר – המקצוענים שמאחורי המהפך של הבית שלכם</h1>
      </section>

      <section className="story-section">
        <div className="story-content">
          <div className="story-text">
            <h2>הסיפור שלנו</h2>
            <p>
              עם למעלה מ-10 שנות ניסיון בתחום כל עבודות הבנייה והשיפוצים, אנחנו מאמינים שכל בית מספר סיפור.
              המומחיות שלנו היא לקחת את החזון שלכם ולהפוך אותו למציאות מרהיבה.
              מה שמניע אותנו? החיוך של הלקוח כשהוא רואה את התוצאה הסופית – 
              את המרחב המושלם שתמיד חלם עליו.
            </p>
          </div>
          <div className="story-image" style={{ backgroundImage: `url(${ImageAbut})` }}>
          </div>
        </div>
      </section>

      <section className="specialties-section">
        <h2>במה אנחנו מתמחים?</h2>
        <div className="cards-container">
          <div className="specialty-card">
            <div className="card-icon">🔨</div>
            <h3>גבס ועיצוב</h3>
            <p>נישות, תקרות צפות ופתרונות דקורטיביים מרהיבים</p>
          </div>

          <div className="specialty-card">
            <div className="card-icon">🏗️</div>
            <h3>כל עבודות הבנייה</h3>
            <p>תוספות בנייה, הרחבות, שיפוצים ועבודות בנייה קלה</p>
          </div>

          <div className="specialty-card">
            <div className="card-icon">⚡</div>
            <h3>עבודות חשמל ואינסטלציה</h3>
            <p>תשתיות ומערכות חשמל בטוחות על ידי חשמלאי מוסמך</p>
          </div>

          <div className="specialty-card">
            <div className="card-icon">🎨</div>
            <h3>צבע וגימור</h3>
            <p>צביעה אומנותית וסטנדרט גימור ללא פשרות</p>
          </div>
        </div>
      </section>

      <section className="values-section">
        <h2>תעודת הזהות המקצועית שלנו</h2>
        <div className="values-container">
          <div className="value-item">
            <div className="value-icon">⏰</div>
            <h3>עמידה בזמנים</h3>
            <p>מתחייבים ללוח זמנים מדויק, בלי הפתעות ובלי מריחות</p>
          </div>

          <div className="value-item">
            <div className="value-icon">💎</div>
            <h3>שקיפות מלאה</h3>
            <p>כתב כמויות מפורט והוגן מהרגע הראשון</p>
          </div>

          <div className="value-item">
            <div className="value-icon">✨</div>
            <h3>סדר וניקיון</h3>
            <p>מקפידים על אתר עבודה נקי ומסודר בסוף כל יום עבודה</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>מתכננים שיפוץ? בואו נשב על כוס קפה ונתכנן אותו יחד</h2>
        <button className="cta-button" onClick={() => navigate("/Contact_Page")}>
          ליצירת קשר וייעוץ ראשוני
        </button>
      </section>
    </div>
  );
}

export default About_Page;
