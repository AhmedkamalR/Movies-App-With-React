import React, { useContext } from "react";
import { LanguageContext } from "../../App";
import "./style.css";

export default function Loader() {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  return (
    <div
      className="movies-land-loader"
      role="status"
      aria-live="polite"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="loader-animation" aria-hidden="true">
        <div className="loader-ring"></div>
        <div className="loader-inner-ring"></div>

        <span className="loader-letter">M</span>
      </div>

      <h2 className="loader-brand" aria-hidden="true">
        MOVIES <span>LAND</span>
      </h2>

      <div className="loader-message">
        <span>
          {isArabic ? "جاري التحميل" : "Loading"}
        </span>

        <div className="loader-dots" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
