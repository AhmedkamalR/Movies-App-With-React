import axios from "axios";

// TMDB API Configuration

export const axiosInstance = axios.create({
  baseURL: "https://api.themoviedb.org",

  timeout: 15000,

  headers: {
    Accept: "application/json",
  },
});
