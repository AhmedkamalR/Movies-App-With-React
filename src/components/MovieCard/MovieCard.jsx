import React, { useContext, useState } from "react";
import "./style.css";
import { Link } from "react-router-dom";

import {
  addToFavourites,
  deletefromFavourites,
} from "../../store/actions/action";

import { useDispatch, useSelector } from "react-redux";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHeart,
  faStar,
  faEye,
  faCalendarAlt,
  faArrowRight,
  faArrowLeft,
  faFilm,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

import { LanguageContext } from "../../App";

// Movie Card Translations

const translations = {
  en: {
    untitled: "Untitled",
    noPoster: "No poster available",
    unknownDate: "Unknown release date",
    votes: "Votes",
    popularity: "Popularity",
    rating: "Rating",
    viewDetails: "View Details",
    addFavourite: "Add to favourites",
    removeFavourite: "Remove from favourites",
  },

  ar: {
    untitled: "فيلم بدون عنوان",
    noPoster: "لا توجد صورة متاحة",
    unknownDate: "تاريخ الإصدار غير متاح",
    votes: "عدد التصويتات",
    popularity: "الشعبية",
    rating: "التقييم",
    viewDetails: "عرض التفاصيل",
    addFavourite: "إضافة إلى المفضلة",
    removeFavourite: "إزالة من المفضلة",
  },
};

export default function MovieCard({ movie }) {
  const favourites = useSelector(
    (state) => state.favourites
  );

  const { language } = useContext(LanguageContext);

  const dispatch = useDispatch();

  const isArabic = language === "ar";

  const t = translations[language] || translations.en;

  const locale = isArabic ? "ar-EG" : "en-US";

  // Poster Error State

  const [failedPosterPath, setFailedPosterPath] =
    useState(null);

  const hasPoster =
    !!movie.poster_path &&
    failedPosterPath !== movie.poster_path;

  // Favourite State

  const isFavourite = favourites?.some(
    (item) => String(item.id) === String(movie.id)
  );

  // Toggle Favourite

  const toggleFavourite = () => {
    if (isFavourite) {
      dispatch(deletefromFavourites(movie.id));
    } else {
      dispatch(addToFavourites(movie));
    }
  };

  // Format Numbers

  const formatNumber = (value, decimals = 0) => {
    const number = Number(value);

    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(
      Number.isFinite(number) ? number : 0
    );
  };

  // Format Release Date

  const formatReleaseDate = (date) => {
    if (!date) {
      return t.unknownDate;
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return t.unknownDate;
    }

    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
      calendar: "gregory",
    }).format(parsedDate);
  };

  // Movie Information

  const movieTitle =
    movie.title ||
    movie.original_title ||
    t.untitled;

  const rating = formatNumber(
    movie.vote_average,
    1
  );

  const popularity = formatNumber(
    movie.popularity,
    1
  );

  const voteCount = formatNumber(
    movie.vote_count
  );

  const releaseDate = formatReleaseDate(
    movie.release_date
  );

  const favouriteLabel = isFavourite
    ? t.removeFavourite
    : t.addFavourite;

  return (
    <article
      className="movies-land-card"
      dir={isArabic ? "rtl" : "ltr"}
    >

      {/* Movie Poster */}

      <div className="movie-poster-wrapper">

        {hasPoster ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            className="movie-poster"
            alt={movieTitle}
            loading="lazy"
            decoding="async"
            onError={() =>
              setFailedPosterPath(movie.poster_path)
            }
          />
        ) : (
          <div className="movie-poster-placeholder">
            <FontAwesomeIcon icon={faFilm} />

            <span>{t.noPoster}</span>
          </div>
        )}

        <div className="movie-poster-overlay" />

        {/* Rating Badge */}

        <div
          className="movie-rating-badge"
          aria-label={`${t.rating}: ${rating}`}
          title={`${t.rating}: ${rating}`}
        >
          <FontAwesomeIcon icon={faStar} />

          <span>{rating}</span>
        </div>

        {/* Favourite Button */}

        <button
          type="button"
          className={`movie-favourite-button ${
            isFavourite ? "movie-is-favourite" : ""
          }`}
          onClick={toggleFavourite}
          aria-pressed={!!isFavourite}
          aria-label={favouriteLabel}
          title={favouriteLabel}
        >
          <FontAwesomeIcon icon={faHeart} />
        </button>

      </div>

      {/* Movie Information */}

      <div className="movie-card-content">

        {/* Movie Title */}

        <h3
          className="movie-card-title"
          title={movieTitle}
          dir="auto"
        >
          {movieTitle}
        </h3>

        {/* Release Date */}

        <div className="movie-card-date">
          <FontAwesomeIcon icon={faCalendarAlt} />

          <span>{releaseDate}</span>
        </div>

        {/* Movie Statistics */}

        <div className="movie-card-stats">

          {/* Vote Count */}

          <div className="movie-stat-item">
            <FontAwesomeIcon icon={faUsers} />

            <div>
              <span className="movie-stat-label">
                {t.votes}
              </span>

              <strong>{voteCount}</strong>
            </div>
          </div>

          {/* Popularity */}

          <div className="movie-stat-item">
            <FontAwesomeIcon icon={faEye} />

            <div>
              <span className="movie-stat-label">
                {t.popularity}
              </span>

              <strong>{popularity}</strong>
            </div>
          </div>

        </div>

        {/* Movie Details Button */}

        <Link
          to={{
            pathname: `/Movies/${movie.id}`,
            state: movie,
          }}
          className="movie-details-button"
        >
          <span>{t.viewDetails}</span>

          <FontAwesomeIcon
            icon={
              isArabic
                ? faArrowLeft
                : faArrowRight
            }
          />
        </Link>

      </div>
    </article>
  );
}
