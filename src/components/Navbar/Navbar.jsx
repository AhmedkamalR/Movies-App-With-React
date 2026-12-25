
import {
  useContext,
  useState,
  useEffect,
} from "react";

import {
  Link,
  NavLink,
  useHistory,
  useLocation,
} from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faHeart,
  faSearch,
  faGlobe,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";

import { useSelector } from "react-redux";
import { LanguageContext } from "../../App";

import "./style.css";

// Navbar Translations

const translations = {
  en: {
    home: "Home",
    movies: "Movies",
    favourites: "Favourites",
    searchPlaceholder: "Search movies...",
    searchLabel: "Search movies",
    search: "Search",
    clearSearch: "Clear search",
    signIn: "Sign In",
    signUp: "Sign Up",
    openMenu: "Open navigation",
    closeMenu: "Close navigation",
    switchLanguage: "Switch to Arabic",
    navigation: "Main navigation",
  },

  ar: {
    home: "الرئيسية",
    movies: "الأفلام",
    favourites: "المفضلة",
    searchPlaceholder: "ابحث عن فيلم...",
    searchLabel: "البحث عن الأفلام",
    search: "بحث",
    clearSearch: "مسح البحث",
    signIn: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    openMenu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    switchLanguage: "التبديل إلى الإنجليزية",
    navigation: "القائمة الرئيسية",
  },
};

export default function Navbar() {
  const history = useHistory();
  const location = useLocation();

  const favNumber = useSelector(
    (state) => state.favourites.length
  );

  const { language, setLanguage } =
    useContext(LanguageContext);

  const isArabic = language === "ar";
  const locale = isArabic ? "ar-EG" : "en-US";

  const t = translations[language] || translations.en;

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Synchronize search with URL

  useEffect(() => {
    const params = new URLSearchParams(
      location.search
    );

    const query =
      location.pathname.toLowerCase() === "/movies"
        ? params.get("search") || ""
        : "";

    setSearchQuery(query);
    setMenuOpen(false);

  }, [location.pathname, location.search]);

  // Change Language

  const handleLanguageChange = () => {
    setLanguage(language === "en" ? "ar" : "en");
  };

  // Close Mobile Menu

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Search Movies

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchQuery.trim();

    if (!query) {
      history.push("/Movies");
      closeMenu();
      return;
    }

    const params = new URLSearchParams({
      search: query,
    });

    history.push(`/Movies?${params.toString()}`);

    closeMenu();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Clear Search

  const clearSearch = () => {
    setSearchQuery("");

    if (
      location.pathname.toLowerCase() === "/movies" &&
      new URLSearchParams(location.search).has("search")
    ) {
      history.push("/Movies");
    }
  };

  return (
    <nav
      className="movies-navbar navbar navbar-expand-lg"
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={t.navigation}
    >
      <div className="movies-navbar-container">

        {/* Brand */}

        <Link
          className="movies-navbar-brand"
          to="/"
          onClick={closeMenu}
          dir="ltr"
        >
          MOVIES <span>LAND</span>
        </Link>

        {/* Mobile Menu Button */}

        <button
          className="movies-navbar-toggler"
          type="button"
          onClick={() =>
            setMenuOpen((previous) => !previous)
          }
          aria-controls="moviesNavbarNav"
          aria-expanded={menuOpen}
          aria-label={
            menuOpen ? t.closeMenu : t.openMenu
          }
        >
          <FontAwesomeIcon
            icon={menuOpen ? faTimes : faBars}
          />
        </button>

        {/* Navigation Content */}

        <div
          id="moviesNavbarNav"
          className={`movies-navbar-content ${
            menuOpen ? "movies-menu-open" : ""
          }`}
        >

          {/* Main Navigation */}

          <ul className="movies-navbar-links">

            <li>
              <NavLink
                exact
                to="/"
                className="movies-nav-link"
                activeClassName="movies-nav-active"
                onClick={closeMenu}
              >
                {t.home}
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/Movies"
                className="movies-nav-link"
                activeClassName="movies-nav-active"
                onClick={closeMenu}
              >
                {t.movies}
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/Favourites"
                className="movies-nav-link movies-favourites"
                activeClassName="movies-nav-active"
                onClick={closeMenu}
              >
                <FontAwesomeIcon
                  icon={faHeart}
                  className="movies-heart-icon"
                />

                <span>{t.favourites}</span>

                {favNumber > 0 && (
                  <span className="movies-fav-count">
                    {new Intl.NumberFormat(locale).format(
                      favNumber
                    )}
                  </span>
                )}
              </NavLink>
            </li>

          </ul>

          {/* Navbar Actions */}

          <div className="movies-navbar-actions">

            {/* Search Form */}

            <form
              className="movies-search-form"
              onSubmit={handleSearch}
              role="search"
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder={t.searchPlaceholder}
                aria-label={t.searchLabel}
                autoComplete="off"
                maxLength={200}
                dir="auto"
              />

              {searchQuery && (
                <button
                  type="button"
                  className="movies-search-clear"
                  onClick={clearSearch}
                  aria-label={t.clearSearch}
                  title={t.clearSearch}
                >
                  <FontAwesomeIcon icon={faTimes} />
                </button>
              )}

              <button
                type="submit"
                className="movies-search-button"
                aria-label={t.search}
                title={t.search}
              >
                <FontAwesomeIcon icon={faSearch} />
              </button>
            </form>

            {/* Language Switcher */}

            <button
              type="button"
              onClick={handleLanguageChange}
              className="movies-language-button"
              aria-label={t.switchLanguage}
              title={t.switchLanguage}
            >
              <FontAwesomeIcon icon={faGlobe} />

              <span dir="ltr">
                {language.toUpperCase()}
              </span>
            </button>

            {/* Authentication Links */}

            <div className="movies-auth-links">

              <NavLink
                to="/Login"
                className="movies-signin-link"
                activeClassName="movies-auth-active"
                onClick={closeMenu}
              >
                {t.signIn}
              </NavLink>

              <NavLink
                to="/Register"
                className="movies-signup-link"
                activeClassName="movies-signup-active"
                onClick={closeMenu}
              >
                {t.signUp}
              </NavLink>

            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
