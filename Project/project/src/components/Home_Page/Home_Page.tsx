import React from "react";
import "./Home_Page.css";
import { useNavigate } from "react-router-dom";
import ImageHomePage from "../../image/ImageHomePage.png";
import ImageAboutToHome from "../../image/IamgeAbutToHomePage.png";
import ImageTestimonialsToHome from "../../image/ImageTestimonialsToHomePage.png";
import ImageProjectToHome from "../../image/ImageProjectToHomePage.png";
import ImageContactToHome from "../../image/ImageContactToHomePage.png";
import ImageRatingToHome from "../../image/ImageRatingToHomePage.png";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Home_Page() {
  const navigate = useNavigate();

  const pageCards = [
    {
      id: 1,
      title: "אודות",
      description: "הכירו אותנו - המקצוענים שמאחורי כל פרויקט",
      image: ImageAboutToHome,
      path: "/About_Page"
    },
    {
      id: 2,
      title: "הפרוייקטים שלנו",
      description: "גלריה של פרויקטים מוצלחים שביצענו",
      image: ImageProjectToHome,
      path: "/Projects_Page"
    },
    {
      id: 3,
      title: "המלצות חמות",
      description: "מה לקוחות מרוצים אומרים עלינו",
      image: ImageTestimonialsToHome,
      path: "/Recommendations_Page"
    },
    {
      id: 4,
      title: "צור קשר",
      description: "נשמח לשמוע מכם - צרו איתנו קשר היום",
      image: ImageContactToHome,
      path: "/Contact_Page"
    },
  {
    id: 5,
    title: "דרג אותנו",
    description: "תנו לנו ציון והמלצה כדי שנוכל להשתפר",
    image: ImageRatingToHome, 
    path: "/Rating_Page"
  }
  ];

  return (
    <div className="Home_Page">
      <GlobalMenu />

      <section className="hero-section">
        <img src={ImageHomePage} alt="hero" className="hero-bg" />
        <div className="hero-content">
          <h1>למעלה מ-10 שנים שהופכים חלומות למציאות – כל עבודות הבנייה והשיפוצים בסטנדרט הגבוה ביותר</h1>
        </div>
        <div className="scroll-indicator">
          <span>גלול למטה</span>
          <span className="arrow">↓</span>
        </div>
      </section>

      <section className="pages-grid-section">
        <h2 className="section-title">גלה את השירותים שלנו</h2>
        <div className="pages-grid">
          {pageCards.map((card) => (
            <div
              key={card.id}
              className="page-card"
              onClick={() => navigate(card.path)}
            >
              <div 
                className="card-image"
                style={{ backgroundImage: `url(${card.image})` }}
              >
                <div className="card-overlay"></div>
              </div>
              <div className="card-content">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="card-arrow">→</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home_Page;
