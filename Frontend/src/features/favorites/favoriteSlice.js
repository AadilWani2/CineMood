import { createSlice } from "@reduxjs/toolkit";

const loadFavorites = () => {
  const stored = localStorage.getItem("favorites");

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

const saveFavorites = (favorites) => {
  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    movies: loadFavorites()
  },
  reducers: {
    addToFavorites: (state, action) => {
      const exists = state.movies.some(
        (movie) =>
          movie.id === action.payload.id
      );

      if (!exists) {
        state.movies.push(action.payload);
        saveFavorites(state.movies);
      }
    },

    removeFromFavorites: (state, action) => {
      state.movies = state.movies.filter(
        (movie) =>
          movie.id !== action.payload
      );

      saveFavorites(state.movies);
    }
  }
});

export const {
  addToFavorites,
  removeFromFavorites
} = favoritesSlice.actions;

export default favoritesSlice.reducer;