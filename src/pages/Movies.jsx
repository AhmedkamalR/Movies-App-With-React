
import {
  useEffect,
  useState,
  useContext,
} from "react";

import {
  useLocation,
  useHistory,
} from "react-router-dom";

import MovieCard from "../components/MovieCard/MovieCard";
import Loader from "../components/Loader/Loader";

import { useDispatch, useSelector } from "react-redux";
import { getMoviesList } from "../store/actions/movies";
import { LanguageContext } from "../App";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faChevronLeft,
  faChevronRight,
  faFilm,
  faExclamationCircle,
  faRedo,
  faSearch,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

import "./style.css";

// Page Translations

const translations = {
  en: {
    eyebrow: "EXPLORE THE CINEMA",
    title: "Popular Movies",
    description:
      "Discover popular movies and find your next favourite.",

    searchEyebrow: "DISCOVER MOVIES",
    searchTitle: "Search Results",
    searchDescription: "Showing results for",
    clearSearch: "Clear Search",
    backToPopular: "Back to Popular Movies",

    page: "Page",
    of: "of",
    previous: "Previous",
    next: "Next",
    pagination: "Movies pagination",

    errorTitle: "Unable to load movies",
    errorDescription:
      "Please check your connection and try again.",

    retry: "Try Again",

    emptyTitle: "No Movies Found",
    emptyDescription:
      "There are no movies available at the moment.",

    searchEmptyTitle: "No Results Found",
    searchEmptyDescription:
      "Try searching for a different movie title.",

    results: "Movies",
    searchResults: "Results",
  },

  ar: {
    eyebrow: "عالم السينما",
    title: "الأفلام الرائجة",
    description:
      "اكتشف أحدث الأفلام وأضف المفضلة إلى قائمتك.",

    searchEyebrow: "اكتشف الأفلام",
    searchTitle: "نتائج البحث",
    searchDescription: "عرض نتائج البحث عن",
    clearSearch: "مسح البحث",
    backToPopular: "العودة للأفلام الرائجة",

    page: "الصفحة",
    of: "من",
    previous: "السابق",
    next: "التالي",
    pagination: "صفحات الأفلام",

    errorTitle: "تعذر تحميل الأفلام",
    errorDescription:
      "يرجى التحقق من اتصال الإنترنت والمحاولة مرة أخرى.",

    retry: "حاول مرة أخرى",

    emptyTitle: "لا توجد أفلام",
    emptyDescription:
      "لا توجد أفلام متاحة في الوقت الحالي.",

    searchEmptyTitle: "لا توجد نتائج",
    searchEmptyDescription:
      "حاول البحث باستخدام اسم فيلم آخر.",

    results: "فيلم",
    searchResults: "نتيجة",
  },
};

// Read search query from URL

export default function Movies() {
  const location = useLocation();

  const searchQuery =
    new URLSearchParams(location.search)
      .get("search")
      ?.trim() || "";

  return (
    <MoviesContent
      key={searchQuery}
      searchQuery={searchQuery}
    />
  );
}

// Movies Page Content

function MoviesContent({ searchQuery }) {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  const {
    list: movies,
    totalPages,
    totalResults,
  } = useSelector((state) => state.movies);

  const dispatch = useDispatch();
  const history = useHistory();

  const { language } = useContext(LanguageContext);

  const isArabic = language === "ar";
  const isSearching = Boolean(searchQuery);

  const locale = isArabic ? "ar-EG" : "en-US";

  const t = translations[language] || translations.en;

  // Format numbers based on language

  const formatNumber = (number) => {
    return new Intl.NumberFormat(locale).format(number);
  };

  // Fetch Popular Movies or Search Results

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovies = async () => {
      setLoading(true);
      setError(false);

      try {
        const result = await dispatch(
          getMoviesList(
            language,
            page,
            controller.signal,
            searchQuery
          )
        );

        if (controller.signal.aborted) return;

        if (!result) {
          setError(true);
          return;
        }

        const availablePages = Math.min(
          result.total_pages || 0,
          500
        );

        if (
          availablePages > 0 &&
          page > availablePages
        ) {
          setPage(availablePages);
        }

      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchMovies();

    return () => controller.abort();

  }, [
    dispatch,
    language,
    page,
    retryCount,
    searchQuery,
  ]);

  // Change current page

  const changePage = (newPage) => {
    if (
      loading ||
      newPage < 1 ||
      newPage > totalPages ||
      newPage === page
    ) {
      return;
    }

    setLoading(true);
    setPage(newPage);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Generate pagination numbers

  const getPageNumbers = () => {
    if (totalPages < 1) return [];

    const start = Math.max(
      1,
      Math.min(page - 2, totalPages - 4)
    );

    const end = Math.min(
      totalPages,
      start + 4
    );

    return Array.from(
      { length: end - start + 1 },
      (_, index) => start + index
    );
  };

  // Retry failed request

  const retryRequest = () => {
    setLoading(true);
    setError(false);

    setRetryCount(
      (previous) => previous + 1
    );
  };

  // Clear Search

  const clearSearch = () => {
    history.push("/Movies");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main
      className="movies-page"
      dir={isArabic ? "rtl" : "ltr"}
      aria-busy={loading}
    >

      {/* Page Header */}

      <header className="movies-page-header">

        <div className="movies-page-heading">

          <div className="movies-page-icon">
            <FontAwesomeIcon
              icon={isSearching ? faSearch : faFilm}
            />
          </div>

          <div>

            <span className="movies-page-eyebrow">
              {isSearching
                ? t.searchEyebrow
                : t.eyebrow}
            </span>

            <h1>
              {isSearching
                ? t.searchTitle
                : t.title}
            </h1>

            <p>
              {isSearching ? (
                <>
                  {t.searchDescription}
                  {" "}
                  <strong dir="auto">
                    "{searchQuery}"
                  </strong>
                </>
              ) : (
                t.description
              )}
            </p>

            {!loading && !error && (
              <span className="movies-results-count">
                {formatNumber(totalResults || 0)}
                {" "}
                {isSearching
                  ? t.searchResults
                  : t.results}
              </span>
            )}

          </div>

        </div>

        <div className="movies-page-counter">

          <span>{t.page}</span>

          <strong>
            {new Intl.NumberFormat(locale, {
              minimumIntegerDigits: 2,
              useGrouping: false,
            }).format(page)}
          </strong>

        </div>

      </header>

      {/* Search Controls */}

      {isSearching && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginBottom: "24px",
          }}
        >
          <button
            type="button"
            className="movies-pagination-nav"
            onClick={clearSearch}
          >
            <FontAwesomeIcon icon={faTimes} />

            {t.clearSearch}
          </button>
        </div>
      )}

      {/* Loading State */}

      {loading ? (

        <div
          className="movies-loading-state"
          role="status"
        >
          <Loader />
        </div>

      ) : error ? (

        /* Error State */

        <div
          className="movies-feedback-state"
          role="alert"
        >

          <div className="movies-feedback-icon">
            <FontAwesomeIcon
              icon={faExclamationCircle}
            />
          </div>

          <h2>{t.errorTitle}</h2>

          <p>{t.errorDescription}</p>

          <button
            type="button"
            className="movies-retry-button"
            onClick={retryRequest}
          >
            <FontAwesomeIcon icon={faRedo} />

            {t.retry}
          </button>

        </div>

      ) : !movies?.length ? (

        /* Empty State */

        <div className="movies-feedback-state">

          <div className="movies-feedback-icon">
            <FontAwesomeIcon
              icon={isSearching ? faSearch : faFilm}
            />
          </div>

          <h2>
            {isSearching
              ? t.searchEmptyTitle
              : t.emptyTitle}
          </h2>

          <p>
            {isSearching
              ? t.searchEmptyDescription
              : t.emptyDescription}
          </p>

          <button
            type="button"
            className="movies-retry-button"
            onClick={
              isSearching
                ? clearSearch
                : retryRequest
            }
          >
            <FontAwesomeIcon
              icon={isSearching ? faFilm : faRedo}
            />

            {isSearching
              ? t.backToPopular
              : t.retry}
          </button>

        </div>

      ) : (

        <>

          {/* Movies Grid */}

          <section className="movies-page-grid">

            {movies.map((movie) => (
              <div
                className="movies-page-grid-item"
                key={movie.id}
              >
                <MovieCard movie={movie} />
              </div>
            ))}

          </section>

          {/* Dynamic Pagination */}

          {totalPages > 1 && (

            <nav
              className="movies-pagination"
              aria-label={t.pagination}
            >

              <div className="movies-pagination-controls">

                <button
                  type="button"
                  className="movies-pagination-nav"
                  disabled={loading || page <= 1}
                  onClick={() => changePage(page - 1)}
                >
                  <FontAwesomeIcon
                    icon={
                      isArabic
                        ? faChevronRight
                        : faChevronLeft
                    }
                  />

                  <span>{t.previous}</span>

                </button>

                <div className="movies-pagination-numbers">

                  {getPageNumbers().map((number) => (

                    <button
                      type="button"
                      key={number}
                      className={`movies-pagination-number ${
                        page === number
                          ? "movies-pagination-active"
                          : ""
                      }`}
                      aria-current={
                        page === number
                          ? "page"
                          : undefined
                      }
                      disabled={loading}
                      onClick={() => changePage(number)}
                    >
                      {formatNumber(number)}
                    </button>

                  ))}

                </div>

                <button
                  type="button"
                  className="movies-pagination-nav movies-pagination-next"
                  disabled={
                    loading || page >= totalPages
                  }
                  onClick={() => changePage(page + 1)}
                >
                  <span>{t.next}</span>

                  <FontAwesomeIcon
                    icon={
                      isArabic
                        ? faChevronLeft
                        : faChevronRight
                    }
                  />

                </button>

              </div>

              <p className="movies-pagination-info">
                {t.page} {formatNumber(page)}
                {" "}{t.of}{" "}
                {formatNumber(totalPages)}
              </p>

            </nav>

          )}

        </>

      )}

    </main>
  );
}
