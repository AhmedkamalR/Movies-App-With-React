import React, { useContext } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import MovieCard from "../../components/MovieCard/MovieCard";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faFilm,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { LanguageContext } from "../../App";
import "./style.css";

export default function Favourite() {
  const movies = useSelector(
    (state) => state.favourites
  ) || [];

  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  return (
    <main
      className="movies-favourites-page"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Page Header */}

      <header className="favourites-header">
        <div className="favourites-heading">
          <div className="favourites-header-icon">
            <FontAwesomeIcon icon={faHeart} />
          </div>

          <div>
            <span className="favourites-eyebrow">
              {isArabic
                ? "مجموعتك الخاصة"
                : "YOUR PERSONAL COLLECTION"}
            </span>

            <h1>
              {isArabic
                ? "الأفلام المفضلة"
                : "My Favourites"}
            </h1>

            <p>
              {isArabic
                ? "جميع أفلامك المفضلة في مكان واحد."
                : "All your favourite movies in one place."}
            </p>
          </div>
        </div>

        <div className="favourites-counter">
          <FontAwesomeIcon icon={faHeart} />

          <strong>{movies.length}</strong>

          <span>
            {isArabic
              ? "أفلام"
              : movies.length === 1
              ? "Movie"
              : "Movies"}
          </span>
        </div>
      </header>

      {/* Movies Grid */}

      {movies.length > 0 ? (
        <section className="favourites-grid">
          {movies.map((movie) => (
            <div
              className="favourites-grid-item"
              key={movie.id}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </section>
      ) : (
        /* Empty State */

        <section className="favourites-empty">
          <div className="favourites-empty-icon">
            <FontAwesomeIcon icon={faHeart} />
          </div>

          <h2>
            {isArabic
              ? "لا توجد أفلام مفضلة بعد"
              : "No Favourites Yet"}
          </h2>

          <p>
            {isArabic
              ? "اكتشف الأفلام وأضف ما يعجبك إلى قائمة المفضلة."
              : "Your collection is waiting to be filled. Explore movies and save the ones you love."}
          </p>

          <Link
            to="/Movies"
            className="favourites-explore-button"
          >
            <FontAwesomeIcon icon={faFilm} />

            <span>
              {isArabic
                ? "استكشف الأفلام"
                : "Explore Movies"}
            </span>

            <FontAwesomeIcon
              icon={faArrowRight}
              className="favourites-arrow"
            />
          </Link>
        </section>
      )}
    </main>
  );
}
