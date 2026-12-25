import { ADD_FAV, REMOVE_FAV } from "../actions/types";

const INITIAL_STATE = [];

export default function favouritesReducer(
  state = INITIAL_STATE,
  action
) {
  switch (action.type) {
    case ADD_FAV: {
      const movie = action.payload;

      if (!movie || movie.id == null) {
        return state;
      }

      const alreadyExists = state.some(
        (item) => item.id === movie.id
      );

      if (alreadyExists) {
        return state;
      }

      return [
        { ...movie, favourite: true },
        ...state,
      ];
    }

    case REMOVE_FAV:
      return state.filter(
        (item) => item.id !== action.payload
      );

    default:
      return state;
  }
}
