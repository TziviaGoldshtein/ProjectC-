import React from "react";
import "./Recommendations_Page.css";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Recommendations_Page() {
  const recommendations = [
    {
      name: "אריה.ז מודעין",
      project: "צביעת 2 חדרי שינה ומטבח, ללא תקרה כולל שפכטל ותיקונים קלים איפה שצריך",
      text: "היה ממש אחלה, מכל הבחינות! עובד מיומן ומקצועי, סיים את העבודה מהר.",
      rating: 5
    },
    {
      name: "צבי.ז ירושלים",
      project: "תיקוני צבע בדירה",
      text: "היה מקצועי, אדיב ונחמד. תודה, היה מדהים!",
      rating: 5
    },
    {
      name: "נועה.א ירושלים",
      project: "שפכטל וצבע בחדר אמבטיה",
      text: "היה אחלה! ממש נעים ונחמד, הסביר הכול בסבלנות וכמו שצריך.",
      rating: 5
    },
    {
      name: "יעל.פ ירושלים",
      project: "צביעת דירה בת שתיים וחצי חדרים כולל צביעת דלתות",
      text: "אנחנו מאוד מרוצים! הוא הבין את מה שאנחנו רוצים והיה הוגן.",
      rating: 5
    },
    {
      name: "אביטל.א ירושלים",
      project: "צביעת מעון עם ארבעה חדרים, מבואה ומסדרונות בצבע שמן",
      text: "היתה לי ממש חוויה מקסימה לעבוד איתו. הוא רציני, אחראי, פעם ראשונה בחיים שאחרי כמה צבעים הייתי מרוצה. הוא הוגן מכל בחינה, עמד במילה, תיקתק את העבודה, עשה הכל נקי ולא מרח את העבודה. ממש ממליצה לקחת אותו לעבודה.",
      rating: 5
    },
    {
      name: "משה.כ מודיעין",
      project: "תיקוני סדקים בקירות וצביעה",
      text: "היה בסדר גמור! הפעילות הזאת בוצעה בשני חדרים.",
      rating: 4
    },
    {
      name: "לקוח מרוצה",
      project: "צביעת קירות בסלון",
      text: "היה טוב מאד! הסכים להחליף גוון אחרי שצבע חלק בלבן בתוספת תשלום.",
      rating: 5
    },
    {
      name: "לקוח ממליץ",
      project: "פירוק הנמכת גבס שתפסה עובש, מילוי טיח וצבע בחומרים נגד עובש והתקנת תאורה",
      text: "העובד ששלח היה מקסים ומקצועי. עבד ברצף ובחריצות.",
      rating: 5
    }
  ];

  return (
    <div className="Recommendations_Page">
      <GlobalMenu />
      <section className="recommendations-hero">
        <h1>המלצות חמות מלקוחות מרוצים</h1>
        <p>מה שהלקוחות שלנו אומרים עלינו</p>
      </section>

      <section className="recommendations-grid">
        {recommendations.map((rec, index) => (
          <div key={index} className="recommendation-card">
            <div className="stars">
              {[...Array(rec.rating)].map((_, i) => (
                <span key={i}>⭐</span>
              ))}
            </div>
            <p className="recommendation-text">"{rec.text}"</p>
            <div className="recommendation-footer">
              <h3>{rec.name}</h3>
              <p className="project-type">{rec.project}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Recommendations_Page;
