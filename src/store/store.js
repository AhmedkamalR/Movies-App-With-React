import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";
import reducers from "./reducers/combineReducers";

const STORAGE_KEY = "movies-land-favourites";

// Load saved favourites

const loadFavourites = () => {
  try {
    const savedFavourites =
      localStorage.getItem(STORAGE_KEY);

    if (!savedFavourites) {
      return [];
    }

    const parsedFavourites = JSON.parse(savedFavourites);

    return Array.isArray(parsedFavourites)
      ? parsedFavourites
      : [];
  } catch {
    return [];
  }
};

// Initial persisted state

const preloadedState = {
  favourites: loadFavourites(),
};

// Create Redux Store

const middleware = applyMiddleware(thunk);

export const store = createStore(
  reducers,
  preloadedState,
  import.meta.env.DEV
    ? composeWithDevTools(middleware)
    : middleware
);

// Save favourites when they change

let previousFavourites = store.getState().favourites;

store.subscribe(() => {
  const currentFavourites = store.getState().favourites;

  if (currentFavourites !== previousFavourites) {
    previousFavourites = currentFavourites;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(currentFavourites)
      );
    } catch (error) {
      console.warn("Unable to save favourites.");
    }
  }
});

export default store;
