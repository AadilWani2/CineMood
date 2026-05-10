import { createSlice } from "@reduxjs/toolkit";

const MAX_RECENT_MOVIES = 20;

const loadRecentMovies = () => {
  const stored = localStorage.getItem("recentMovies");

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    return [];
  }
};

const saveRecentMovies = (movies) => {
  localStorage.setItem(
    "recentMovies",
    JSON.stringify(movies)
  );
};

const recentSlice = createSlice({
  name: "recent",
  initialState: {
    movies: loadRecentMovies()
  },
  reducers: {
    addRecentlyViewed: (state, action) => {
      const movie = action.payload;

      // Remove existing occurrence
      state.movies = state.movies.filter(
        (item) => item.id !== movie.id
      );

      // Add to beginning
      state.movies.unshift(movie);

      // Limit to 20 movies
      if (state.movies.length > MAX_RECENT_MOVIES) {
        state.movies = state.movies.slice(
          0,
          MAX_RECENT_MOVIES
        );
      }

      saveRecentMovies(state.movies);
    },

    clearRecentlyViewed: (state) => {
      state.movies = [];
      saveRecentMovies([]);
    }
  }
});

export const {
  addRecentlyViewed,
  clearRecentlyViewed
} = recentSlice.actions;

export default recentSlice.reducer;