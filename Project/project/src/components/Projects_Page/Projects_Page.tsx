import React, { useState } from "react";
import "./Projects_Page.css";
import ImageProjectKitchen from "../../image/ImageProjectKitchen.png";
import ImageProjectApartmentRenovation from "../../image/ImageProjectApartmentRenovation.png";
import ImageProjectKidsRoom from "../../image/ImageProjectKidsRoom.png";
import ImageProjectCoveredBalcony from "../../image/ImageProjectCoveredBalcony.png";
import ImageProjectFloatingCeiling from "../../image/ImageProjectFloatingCeiling.png";
import ImageProjectSmartLighting from "../../image/ImageProjectSmartLighting.png";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Projects_Page() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const projects = [
    {
      id: 1,
      title: "שיפוץ דירה מלא - תל אביב",
      category: "renovation",
      description: "שיפוץ מלא של דירת 4 חדרים כולל עבודות גבס, חשמל וצביעה",
      image: ImageProjectApartmentRenovation
    },
    {
      id: 2,
      title: "תקרה צפה מעוצבת",
      category: "gypsum",
      description: "תקרה צפה עם תאורה נסתרת בסלון מודרני",
      image: ImageProjectFloatingCeiling
    },
    {
      id: 3,
      title: "מטבח חדש",
      category: "renovation",
      description: "עיצוב ובנייה של מטבח חדש מאפס",
      image: ImageProjectKitchen
    },
    {
      id: 4,
      title: "חדר ילדים מעוצב",
      category: "paint",
      description: "צביעה אומנותית ועיצוב חדר ילדים",
      image: ImageProjectKidsRoom
    },
    {
      id: 5,
      title: "תאורה חכמה",
      category: "electric",
      description: "מערכת חשמל ותאורה חכמה לכל הבית",
      image: ImageProjectSmartLighting
    },
    {
      id: 6,
      title: "מרפסת מקורה",
      category: "construction",
      description: "הרחבת מרפסת וקירוי בבנייה קלה",
      image: ImageProjectCoveredBalcony
    }
  ];

  const categories = [
    { id: "all", name: "הכל" },
    { id: "renovation", name: "שיפוצים" },
    { id: "gypsum", name: "גבס" },
    { id: "electric", name: "חשמל" },
    { id: "paint", name: "צביעה" },
    { id: "construction", name: "בנייה קלה" }
  ];

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="Projects_Page">
      <GlobalMenu />
      <section className="projects-hero">
        <h1>הפרוייקטים שלנו</h1>
        <p>גלריה של פרויקטים שביצענו בהצלחה</p>
      </section>

      <section className="projects-content">
        <div className="filter-buttons">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={selectedCategory === cat.id ? "active" : ""}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map(project => (
            <div key={project.id} className="project-card">
              {/* הוספת הדיב של התמונה ובדיקה האם קיימת תמונה לפרויקט */}
              <div className="project-image">
                {project.image ? (
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                ) : (
                  // תצוגת רקע גנרית יפה לפרויקטים שעדיין אין להם תמונה מוגדרת
                  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#888", fontSize: "1.2rem" }}>
                    🔨 בבנייה
                  </div>
                )}
              </div>
              
              <div className="project-info">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Projects_Page;
