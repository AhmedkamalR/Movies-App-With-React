import { useState, useEffect, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faHeart,
  faClock,
  faCalendarAlt,
  faArrowLeft,
  faArrowRight,
  faEye,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";

import { Link, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { LanguageContext } from "../App";

import {
  addToFavourites,
  deletefromFavourites,
} from "../store/actions/action";

import { getMoviesDetails } from "../components/network/MoviesAPIs";

import "./style.css";

const translations = {
  en: {
    loading: "Loading movie details...",
    error: "Unable to load movie",
    back: "Back to Movies",
    retry: "Try Again",
    noPoster: "No Poster Available",
    untitled: "Untitled Movie",
    overview: "Overview",
    noOverview: "No overview available.",
    votes: "Votes",
    popularity: "Popularity",
    minutes: "min",
    addFavourite: "Add to Favourites",
    removeFavourite: "Remove from Favourites",
  },

  ar: {
    loading: "جاري تحميل تفاصيل الفيلم...",
    error: "تعذر تحميل الفيلم",
    back: "العودة للأفلام",
    retry: "حاول مرة أخرى",
    noPoster: "لا توجد صورة متاحة",
    untitled: "فيلم بدون عنوان",
    overview: "قصة الفيلم",
    noOverview: "لا يوجد وصف متاح.",
    votes: "الأصوات",
    popularity: "الشعبية",
    minutes: "دقيقة",
    addFavourite: "إضافة إلى المفضلة",
    removeFavourite: "إزالة من المفضلة",
  },
};

export default function MovieDetails() {
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [posterFailed, setPosterFailed] = useState(false);

  const { language } = useContext(LanguageContext);
  const { id } = useParams();

  const dispatch = useDispatch();

  const favourites = useSelector(
    (state) => state.favourites
  );

  const isArabic = language === "ar";
  const locale = isArabic ? "ar-EG" : "en-US";
  const direction = isArabic ? "rtl" : "ltr";

  const t = translations[language] || translations.en;

  const isFavourite = favourites.some(
    (item) => item.id === movie?.id
  );

  // Format numbers based on selected language

  const formatNumber = (value, decimals = 0) => {
    if (value == null || !Number.isFinite(Number(value))) {
      return "—";
    }

    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    }).format(Number(value));
  };

  // Format release date

  const formatDate = (date) => {
    if (!date) return "—";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "—";
    }

    return new Intl.DateTimeFormat(locale, {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
      calendar: "gregory",
    }).format(parsedDate);
  };

  // Fetch movie details

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovie = async () => {
      setLoading(true);
      setError(false);
      setMovie(null);
      setPosterFailed(false);

      window.scrollTo(0, 0);

      try {
        const response = await getMoviesDetails(
          id,
          language,
          controller.signal
        );

        if (!controller.signal.aborted) {
          setMovie(response.data);
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(
            "Failed to fetch movie details:",
            error.message
          );

          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMovie();

    return () => controller.abort();
  }, [id, language, retryCount]);

  // Toggle favourites

  const toggleFavourite = () => {
    if (!movie) return;

    if (isFavourite) {
      dispatch(deletefromFavourites(movie.id));
    } else {
      dispatch(addToFavourites(movie));
    }
  };

  // Loading state

  if (loading) {
    return (
      <div
        className="movie-details-loading"
        dir={direction}
        role="status"
        aria-live="polite"
      >
        <div
          className="movie-details-spinner"
          aria-hidden="true"
        />

        <p>{t.loading}</p>
      </div>
    );
  }

  // Error state

  if (error || !movie) {
    return (
      <div
        className="movie-details-error"
        dir={direction}
      >
        <h2 role="alert">{t.error}</h2>

        <button
          type="button"
          className="movie-details-favourite"
          onClick={() =>
            setRetryCount((previous) => previous + 1)
          }
        >
          {t.retry}
        </button>

        <Link
          to="/Movies"
          className="movie-details-back"
        >
          <FontAwesomeIcon
            icon={isArabic ? faArrowRight : faArrowLeft}
          />

          {t.back}
        </Link>
      </div>
    );
  }

  const backdrop =
    movie.backdrop_path || movie.poster_path;

  const title =
    movie.title || movie.original_title || t.untitled;

  return (
    <section
      className="movie-details-page"
      dir={direction}
      style={{
        backgroundImage: backdrop
          ? `linear-gradient(
              rgba(0, 0, 0, 0.65),
              rgba(0, 0, 0, 0.98)
            ), url("https://image.tmdb.org/t/p/original${backdrop}")`
          : "none",
      }}
    >
      <div className="movie-details-container">

        <Link
          to="/Movies"
          className="movie-details-back"
        >
          <FontAwesomeIcon
            icon={isArabic ? faArrowRight : faArrowLeft}
          />

          {t.back}
        </Link>

        <div className="movie-details-layout">

          <div className="movie-details-poster">
            {movie.poster_path && !posterFailed ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                alt={title}
                onError={() => setPosterFailed(true)}
              />
            ) : (
              <div className="movie-details-no-poster">
                {t.noPoster}
              </div>
            )}
          </div>

          <div className="movie-details-content">

            <span
              className="movie-details-label"
              dir="ltr"
            >
              MOVIES LAND
            </span>

            <h1 dir="auto">{title}</h1>

            {movie.tagline && (
              <p
                className="movie-details-tagline"
                dir="auto"
              >
                {movie.tagline}
              </p>
            )}

            <div className="movie-details-meta">

              <span className="movie-details-rating">
                <FontAwesomeIcon icon={faStar} />

                {formatNumber(movie.vote_average, 1)}
                {" / "}
                {formatNumber(10)}
              </span>

              <span>
                <FontAwesomeIcon icon={faCalendarAlt} />

                {formatDate(movie.release_date)}
              </span>

              {movie.runtime > 0 && (
                <span>
                  <FontAwesomeIcon icon={faClock} />

                  {formatNumber(movie.runtime)}
                  {" "}
                  {t.minutes}
                </span>
              )}

            </div>

            <div className="movie-details-genres">
              {movie.genres?.map((genre) => (
                <span key={genre.id}>
                  {genre.name}
                </span>
              ))}
            </div>

            <div className="movie-details-overview">
              <h2>{t.overview}</h2>

              <p dir="auto">
                {movie.overview || t.noOverview}
              </p>
            </div>

            <div className="movie-details-stats">

              <div className="movie-details-stat">
                <FontAwesomeIcon icon={faUsers} />

                <div>
                  <span>{t.votes}</span>

                  <strong>
                    {formatNumber(movie.vote_count)}
                  </strong>
                </div>
              </div>

              <div className="movie-details-stat">
                <FontAwesomeIcon icon={faEye} />

                <div>
                  <span>{t.popularity}</span>

                  <strong>
                    {formatNumber(movie.popularity, 1)}
                  </strong>
                </div>
              </div>

            </div>

            <button
              type="button"
              className={`movie-details-favourite ${
                isFavourite ? "is-favourite" : ""
              }`}
              onClick={toggleFavourite}
              aria-pressed={isFavourite}
            >
              <FontAwesomeIcon icon={faHeart} />

              {isFavourite
                ? t.removeFavourite
                : t.addFavourite}
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}
