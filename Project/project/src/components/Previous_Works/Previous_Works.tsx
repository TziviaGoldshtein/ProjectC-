import React from "react";
import "./Previous_Works.css";
import GlobalMenu from "../GlobalMenu/GlobalMenu";

function Previous_Works() {
  return (
    <div className="Previous_Works">
        <GlobalMenu />
        <h1> עבודות קודמות</h1>
        <h2>פרויקט 1</h2>
        <p>תיאור קצר של הפרויקט הראשון.</p>
        <h2>פרויקט 2</h2>
        <p>תיאור קצר של הפרויקט השני.</p>
    </div>
  );
}

export default Previous_Works;