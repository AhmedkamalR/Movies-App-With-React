import { GET_MOVIES_LIST } from "../actions/types";

const INITIAL_STATE = {
  list: [],
  item: {},
  currentPage: 1,
  totalPages: 0,
  totalResults: 0,
};

export function moviesReducer(
  state = INITIAL_STATE,
  action
) {
  switch (action.type) {
    case GET_MOVIES_LIST: {
      const data = action.payload;

      if (Array.isArray(data)) {
        return {
          ...state,
          list: data,
        };
      }

      return {
        ...state,
        list: data?.results || [],
        currentPage: data?.page || 1,
        totalPages: Math.min(
          data?.total_pages || 0,
          500
        ),
        totalResults: data?.total_results || 0,
      };
    }

    default:
      return state;
  }
}
