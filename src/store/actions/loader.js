import { SET_LOADER } from "./types";

// Update Global Loading State

export const setLoader = (isLoading) => ({
  type: SET_LOADER,
  payload: isLoading,
});
