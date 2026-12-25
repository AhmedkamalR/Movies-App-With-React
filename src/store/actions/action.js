import { ADD_FAV, REMOVE_FAV } from "./types";

// Add Movie to Favourites

export const addToFavourites = (movie) => ({
  type: ADD_FAV,
  payload: movie,
});

// Remove Movie from Favourites

export const deletefromFavourites = (movieId) => ({
  type: REMOVE_FAV,
  payload: movieId,
});
