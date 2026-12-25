import { combineReducers } from "redux";

import favouritesReducer from "./reducer";
import { loaderReducer } from "./loader";
import { moviesReducer } from "./movies";

const rootReducer = combineReducers({
  favourites: favouritesReducer,
  movies: moviesReducer,
  isLoading: loaderReducer,
});

export default rootReducer;
