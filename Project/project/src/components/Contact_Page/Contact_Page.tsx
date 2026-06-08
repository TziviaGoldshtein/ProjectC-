import React, { useState } from "react";
import "./Contact_Page.css";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Contact_Page() {
 const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    contactMethod: "phone", // ברירת מחדל: טלפון
    phone: "",
    email: "",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // ---- 1. ולידציות (Validation) ----

    // א. בדיקת אורך שם פרטי ושם משפחה (לפחות 2 אותיות)
    if (formData.firstName.trim().length < 2) {
      alert("השם הפרטי חייב להכיל לפחות 2 אותיות.");
      return;
    }
    if (formData.lastName.trim().length < 2) {
      alert("שם המשפחה חייב להכיל לפחות 2 אותיות.");
      return;
    }

    // ב. בדיקת אורך תיאור הפנייה (לא קצר מדי - לפחות 10 תווים)
    if (formData.message.trim().length < 10) {
      alert("תיאור הפנייה קצר מדי. אנא פרט קצת יותר.");
      return;
    }

    // ג. בדיקה דינמית של חובת שדות ותקינות פורמט לפי דרך התקשורת הנבחרת
    const phoneRegex = /^05\d[-]?\d{7}$/; // בודק מספר סלולרי ישראלי תקין
    const emailRegex = /^[^\s@]+@gmail\.com$/i; // מחייב פורמט מדויק של gmail.com בלבד (לא רגיש לאותיות גדולות/קטנות)

    if (formData.contactMethod === "phone" || formData.contactMethod === "whatsapp") {
      if (!formData.phone.trim()) {
        alert("חובה להזין מספר טלפון עבור דרך התקשורת שנבחרה.");
        return;
      }
      if (!phoneRegex.test(formData.phone)) {
        alert("מספר הטלפון שהוזן אינו תקין. יש להזין מספר סלולרי תקין (למשל: 0501234567).");
        return;
      }
    }

    if (formData.contactMethod === "email") {
      if (!formData.email.trim()) {
        alert("חובה להזין כתובת אימייל עבור דרך התקשורת שנבחרה.");
        return;
      }
      if (!emailRegex.test(formData.email)) {
        alert("כתובת האימייל שהוזנה אינה תקינה.");
        return;
      }
    }

    // במידה והשדות הוזנו אך לא נבחרו כדרך ראשית, ודא שהם תקינים אם הם אינם ריקים
    if (formData.phone.trim() && !phoneRegex.test(formData.phone)) {
      alert("מספר הטלפון אינו תקין.");
      return;
    }
    if (formData.email.trim() && !emailRegex.test(formData.email)) {
      alert("כתובת האימייל אינה תקינה.");
    }

    // ---- 2. בניית האובייקט ושליחה לבאקאנד ----
    const jobData = {
      Name: `${formData.firstName} ${formData.lastName}`, // איחוד שמות עבור ה-DB הנוכחי
      Phone: formData.phone,
      Email: formData.email,
      Message: `[דרך תקשורת מועדפת: ${formData.contactMethod}] ${formData.message}`,
      AddressId: 1
    };

    try {
      const response = await fetch('http://localhost:5056/api/products/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobData),
      });

      if (response.ok) {
        alert('הפנייה נשמרה במערכת! כעת תועבר לוואטסאפ של המנהל.');

        // ---- 3. שליחה לוואטסאפ של המנהל ----
        const managerPhone = "972501234567"; // 👑 שני כאן למספר הטלפון האמיתי של הקבלן/מנהל (בפורמט בינלאומי, בלי ה-0 בהתחלה)
        
        // בניית טקסט הודעה מעוצב וקריא עבור הוואטסאפ
        const whatsappText = encodeURIComponent(
          `👋 שלום מנהל, התקבלה פנייה חדשה מהאתר!\n\n` +
          `👤 *שם מלא:* ${formData.firstName} ${formData.lastName}\n` +
          `📞 *טלפון:* ${formData.phone || "לא הושאר"}\n` +
          `📧 *אימייל:* ${formData.email || "לא הושאר"}\n` +
          `📱 *דרך תקשורת מועדפת:* ${formData.contactMethod === "phone" ? "שיחה טלפונית" : formData.contactMethod === "whatsapp" ? "וואטסאפ" : "אימייל"}\n\n` +
          `✉️ *תיאור הפנייה:*\n${formData.message}`
        );

        // פתיחת חלון וואטסאפ חדש עם ההודעה המוכנה
        window.open(`https://wa.me/${managerPhone}?text=${whatsappText}`, '_blank');

        // איפוס הטופס
        setFormData({ firstName: "", lastName: "", contactMethod: "phone", phone: "", email: "", message: "" });
      } else {
        alert('חלה שגיאה בשמירת הפנייה בשרת.');
      }
    } catch (error) {
      console.error('שגיאת תקשורת מול השרת:', error);
      alert('לא ניתן להתחבר לשרת. ודא שצד השרת (C#) מופעל.');
    }
  };

  return (
    <div className="Contact_Page">
      <GlobalMenu />
      <section className="contact-hero">
        <h1>צור קשר</h1>
        <p>נשמח לשמוע ממך ולתת לך ייעוץ ראשוני ללא עלות</p>
      </section>

      <section className="contact-content">
        <div className="contact-info">
          <h2>פרטי התקשרות</h2>
          <div className="info-item">
            <span className="icon">📞</span>
            <div>
              <h3>טלפון</h3>
              <p>050-1234567</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">📧</span>
            <div>
              <h3>אימייל</h3>
              <p>info@renovations.co.il</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">📍</span>
            <div>
              <h3>כתובת</h3>
              <p>תל אביב, ישראל</p>
            </div>
          </div>

          <div className="info-item">
            <span className="icon">⏰</span>
            <div>
              <h3>שעות פעילות</h3>
              <p>ראשון - חמישי: 8:00-18:00</p>
              <p>שישי: 8:00-13:00</p>
            </div>
          </div>
        </div>

        <div className="contact-form">
          <h2>💬 שלח לנו הודעה</h2>
          <p className="form-description">מלא את הפרטים ונחזור אליך בהקדם האפשרי</p>
          <form onSubmit={handleSubmit}>
            {/* שורה ראשונה: שם פרטי ושם משפחה */}
            <div className="form-row">
              <div className="form-group">
                <label>👤 שם פרטי</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="הכנס שם פרטי"
                  required
                />
              </div>

              <div className="form-group">
                <label>👤 שם משפחה</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="הכנס שם משפחה"
                  required
                />
              </div>
            </div>

            {/* שורה שנייה: בחירת דרך התקשורת */}
            <div className="form-group">
              <label>📞 כיצד תעדיף שניצור עמך קשר?</label>
              <select
                name="contactMethod"
                value={formData.contactMethod}
                onChange={handleChange as any}
                style={{
                  width: "100%", padding: "18px 22px", fontSize: "1.1rem",
                  border: "2px solid #e0e0e0", borderRadius: "12px",
                  textAlign: "right", backgroundColor: "#f8f9fa", direction: "rtl"
                }}
              >
                <option value="phone">📞 שיחה טלפונית</option>
                <option value="whatsapp">💬 הודעת וואטסאפ</option>
                <option value="email">📧 דואר אלקטרוני (אימייל)</option>
              </select>
            </div>

            {/* שורה שלישית: שדות פרטי קשר */}
            <div className="form-row">
              <div className="form-group">
                <label>
                  📱 טלפון / וואטסאפ 
                  {/* {(formData.contactMethod === "phone" || formData.contactMethod === "whatsapp") ? " (חובה)" : ""} */}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0501234567"
                  required={formData.contactMethod === "phone" || formData.contactMethod === "whatsapp"}
                />
              </div>

              <div className="form-group">
                <label>
                  📧 אימייל 
                  {/* {formData.contactMethod === "email" ? " (חובה)" : ""} */}
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="example@email.com"
                  required={formData.contactMethod === "email"}
                />
              </div>
            </div>

            {/* שורה רביעית: תיאור הפניה */}
            <div className="form-group">
              <label>✉️ תיאור הפנייה</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="ספר לנו בפירוט על הפרויקט או השיפוץ שאתה מתכנן..."
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-button">
              <span>שלח פנייה ועבור לוואטסאפ</span>
              <span className="button-icon">💬</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact_Page;
