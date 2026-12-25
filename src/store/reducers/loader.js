import { SET_LOADER } from "../actions/types";

const INITIAL_STATE = false;

export function loaderReducer(
  state = INITIAL_STATE,
  action
) {
  switch (action.type) {
    case SET_LOADER:
      return typeof action.payload === "boolean"
        ? action.payload
        : state;

    default:
      return state;
  }
}
