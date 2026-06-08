import React, { useState } from "react";
import "./Rating_Page.css";
import GlobalMenu from "../GlobalMenu/GlobalMenu";
import { useNavigate } from "react-router-dom";

function Rating_Page() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    project: "",
    text: ""
  });

  const navigate = useNavigate();

  const handleStarClick = (selectedRating: number) => {
    setRating(selectedRating);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert("נא לבחור דירוג כוכבים");
      return;
    }

    const newRecommendation = {
      ...formData,
      rating
    };

    console.log("המלצה חדשה:", newRecommendation);
    alert("תודה רבה על ההמלצה! ההמלצה שלך נשמרה בהצלחה");
    
    setFormData({ name: "", project: "", text: "" });
    setRating(0);
    
    setTimeout(() => {
      navigate("/Recommendations_Page");
    }, 1500);
  };

  return (
    <div className="Rating_Page">
      <GlobalMenu />
      
      <section className="rating-hero">
        <h1>⭐ דרג את השירות שלנו</h1>
        <p>חוות הדעת שלך חשובה לנו ומסייעת ללקוחות אחרים</p>
      </section>

      <section className="rating-content">
        <div className="rating-form-container">
          <form onSubmit={handleSubmit} className="rating-form">
            
            <div className="rating-stars-section">
              <h2>איך היית מדרג את השירות?</h2>
              <div className="stars-display">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star ${star <= (hoverRating || rating) ? "filled" : ""}`}
                    onClick={() => handleStarClick(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    ⭐
                  </span>
                ))}
              </div>
              <p className="rating-text">
                {rating === 0 && "לחץ על הכוכבים לדירוג"}
                {rating === 1 && "😞 לא מרוצה"}
                {rating === 2 && "😕 יכול להיות יותר טוב"}
                {rating === 3 && "🙂 טוב"}
                {rating === 4 && "😊 מצוין"}
                {rating === 5 && "🤩 מושלם!"}
              </p>
            </div>

            <div className="form-group">
              <label>👤 שמך המלא</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="הכנס את שמך"
                required
              />
            </div>

            <div className="form-group">
              <label>🏗️ סוג הפרויקט</label>
              <input
                type="text"
                name="project"
                value={formData.project}
                onChange={handleChange}
                placeholder="לדוגמה: שיפוץ דירה, עבודות גבס, צביעה"
                required
              />
            </div>

            <div className="form-group">
              <label>💬 ההמלצה שלך</label>
              <textarea
                name="text"
                value={formData.text}
                onChange={handleChange}
                rows={6}
                placeholder="ספר לנו על החוויה שלך... מה אהבת? מה הפתיע אותך?"
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-rating-button">
              <span>שמור המלצה</span>
              <span className="button-icon">💾</span>
            </button>
          </form>

          <div className="rating-benefits">
            <h3>למה חשוב לנו הדירוג שלך?</h3>
            <div className="benefit-item">
              <span className="benefit-icon">✅</span>
              <p>עוזר ללקוחות אחרים לקבל החלטה נכונה</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">📈</span>
              <p>מסייע לנו להשתפר ולשפר את השירות</p>
            </div>
            <div className="benefit-item">
              <span className="benefit-icon">🤝</span>
              <p>בונה אמון וקהילת לקוחות מרוצים</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Rating_Page;
