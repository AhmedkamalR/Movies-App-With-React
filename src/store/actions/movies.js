
import {
  getPopularMovies,
  searchMovies,
} from "../../components/network/MoviesAPIs";

import { GET_MOVIES_LIST } from "./types";
import { setLoader } from "./loader";

let latestRequestId = 0;

// Get Popular Movies or Search Results

export const getMoviesList =
  (
    language = "en",
    page = 1,
    signal,
    searchQuery = ""
  ) =>
  async (dispatch) => {
    const requestId = ++latestRequestId;

    const query = searchQuery.trim();

    dispatch(setLoader(true));

    try {
      const response = query
        ? await searchMovies(
            query,
            language,
            page,
            signal
          )
        : await getPopularMovies(
            language,
            page,
            signal
          );

      // Ignore cancelled or outdated requests

      if (
        signal?.aborted ||
        requestId !== latestRequestId
      ) {
        return null;
      }

      // Update Redux Store

      dispatch({
        type: GET_MOVIES_LIST,
        payload: response.data,
      });

      return response.data;

    } catch (error) {
      if (
        !signal?.aborted &&
        requestId === latestRequestId
      ) {
        console.error(
          query
            ? "Failed to search movies:"
            : "Failed to fetch popular movies:",
          error.message
        );
      }

      return null;

    } finally {
      if (requestId === latestRequestId) {
        dispatch(setLoader(false));
      }
    }
  };
