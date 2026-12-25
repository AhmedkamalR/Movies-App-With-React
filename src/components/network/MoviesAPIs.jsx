import { axiosInstance } from "./axiosConfig";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Normalize API Language

const getApiLanguage = (language) => {
  return language === "ar" ? "ar-EG" : "en-US";
};

// Get Popular Movies

export const getPopularMovies = (
  language = "en",
  page = 1,
  signal
) => {
  return axiosInstance.get("/3/movie/popular", {
    params: {
      api_key: API_KEY,
      language: getApiLanguage(language),
      page,
    },
    signal,
  });
};

// Get Movie Details

export const getMoviesDetails = (
  id,
  language = "en",
  signal
) => {
  return axiosInstance.get(`/3/movie/${id}`, {
    params: {
      api_key: API_KEY,
      language: getApiLanguage(language),
    },
    signal,
  });
};

// Search Movies

export const searchMovies = (
  query,
  language = "en",
  page = 1,
  signal
) => {
  return axiosInstance.get("/3/search/movie", {
    params: {
      api_key: API_KEY,
      query: query.trim(),
      language: getApiLanguage(language),
      page,
      include_adult: false,
    },
    signal,
  });
};

// Compatibility with existing imports

export const getMovie = getPopularMovies;
