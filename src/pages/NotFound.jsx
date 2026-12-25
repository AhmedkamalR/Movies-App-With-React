import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faFilm,
  faExclamationTriangle,
} from "@fortawesome/free-solid-svg-icons";
import { LanguageContext } from "../App";
import "./style.css";

export default function NotFound() {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  return (
    <main
      className="movies-not-found"
      dir={isArabic ? "rtl" : "ltr"}
    >
      <div className="not-found-content">

        <div className="not-found-icon">
          <FontAwesomeIcon icon={faExclamationTriangle} />
        </div>

        <span className="not-found-brand">
          MOVIES LAND
        </span>

        <h1 className="not-found-code">404</h1>

        <span className="not-found-line"></span>

        <h2>
          {isArabic
            ? "عذراً، الصفحة غير موجودة"
            : "Oops! Scene Not Found"}
        </h2>

        <p>
          {isArabic
            ? "يبدو أن الصفحة التي تبحث عنها غير موجودة أو تم نقلها. لا تقلق، لا يزال هناك الكثير من الأفلام لاكتشافها."
            : "Looks like this scene is missing from the movie. The page you're looking for doesn't exist or has been moved."}
        </p>

        <div className="not-found-actions">

          <Link to="/" className="not-found-home">
            <FontAwesomeIcon icon={faHome} />

            {isArabic
              ? "الصفحة الرئيسية"
              : "Back to Home"}
          </Link>

          <Link to="/Movies" className="not-found-movies">
            <FontAwesomeIcon icon={faFilm} />

            {isArabic
              ? "استكشف الأفلام"
              : "Explore Movies"}
          </Link>

        </div>

        <span className="not-found-footer">
          {isArabic
            ? "العرض يجب أن يستمر!"
            : "The show must go on!"}
        </span>

      </div>
    </main>
  );
}
