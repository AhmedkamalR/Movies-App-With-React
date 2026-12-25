import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LanguageContext } from "../../App";
import "./Style.css";

const featuredMovies = [
  {
    id: 335988,
    title: "Transformers: The Last Knight",
    titleAr: "المتحولون: الفارس الأخير",
    image:
      "https://image.ibb.co/k7P0kS/transformers4_640x320.jpg",
  },
  {
    id: 335984,
    title: "Blade Runner 2049",
    titleAr: "بليد رانر 2049",
    image:
      "https://image.ibb.co/ct9rQS/Blade_Runner2049_640x320.jpg",
  },
  {
    id: 283995,
    title: "Guardians of the Galaxy: Vol. 2",
    titleAr: "حراس المجرة: الجزء الثاني",
    image:
      "https://image.ibb.co/jAu0kS/GOG2_640x320.jpg",
  },
  {
    id: 315635,
    title: "Spider-Man: Homecoming",
    titleAr: "سبايدر مان: العودة للوطن",
    image:
      "https://image.ibb.co/da7xX7/spiderman_homecoming_640x320.jpg",
  },
  {
    id: 297762,
    title: "Wonder Woman",
    titleAr: "المرأة المعجزة",
    image:
      "https://image.ibb.co/dHdAkS/Wonder_Woman_640x320.jpg",
  },
];

function Home() {
  const { language } = useContext(LanguageContext);
  const isArabic = language === "ar";

  return (
    <main
      className="movies-land-home"
      dir={isArabic ? "rtl" : "ltr"}
    >
      {/* Featured Movie */}

      <section className="home-featured">
        <img
          src="https://image.tmdb.org/t/p/original/7RyHsO4yDXtBv1zUU3mTpHeQ0d5.jpg"
          className="home-featured-image"
          alt="Avengers: Endgame"
        />

        <div className="home-featured-content">
          <span className="home-featured-label">
            {isArabic
              ? "الأكثر رواجاً اليوم"
              : "Trending Today"}
          </span>

          <h1>
            {isArabic
              ? "المنتقمون: نهاية اللعبة"
              : "Avengers: Endgame"}
          </h1>

          <p className="home-featured-description">
            {isArabic
              ? "مهما كلف الأمر، يجتمع المنتقمون من أجل معركة أخيرة."
              : "Whatever it takes. The Avengers assemble for one final battle."}
          </p>

          <Link
            to="/Movies/299534"
            className="home-featured-button"
          >
            {isArabic
              ? "عرض التفاصيل"
              : "View Details"}
          </Link>
        </div>
      </section>

      {/* Featured Collection */}

      <section className="home-collection">
        <div className="home-collection-header">
          <span>
            {isArabic
              ? "اختيارات مميزة"
              : "HANDPICKED FOR YOU"}
          </span>

          <h2>
            {isArabic
              ? "أفلام تستحق المشاهدة"
              : "Featured Collection"}
          </h2>

          <p>
            {isArabic
              ? "اكتشف مجموعة من أشهر الأفلام."
              : "Discover some of the most iconic movies."}
          </p>
        </div>

        {/* Animated Movie Accordion */}

        <div className="home-accordion">
          {featuredMovies.map((movie) => (
            <Link
              key={movie.id}
              to={`/Movies/${movie.id}`}
              className="home-accordion-item"
              aria-label={
                isArabic ? movie.titleAr : movie.title
              }
            >
              <img
                src={movie.image}
                alt={isArabic ? movie.titleAr : movie.title}
                className="home-accordion-image"
              />

              <div className="home-accordion-overlay">
                <h3>
                  {isArabic
                    ? movie.titleAr
                    : movie.title}
                </h3>

                <span>
                  {isArabic
                    ? "عرض التفاصيل"
                    : "View Details"}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <Link
          to="/Movies"
          className="home-explore-button"
        >
          {isArabic
            ? "استكشف جميع الأفلام"
            : "Explore All Movies"}

          <span aria-hidden="true">
            {isArabic ? "←" : "→"}
          </span>
        </Link>
      </section>
    </main>
  );
}

export default Home;
