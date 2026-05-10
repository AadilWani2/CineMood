import { createSlice } from "@reduxjs/toolkit";

const getStoredWatchlist = () => {
  const stored = localStorage.getItem("watchlist");
  return stored ? JSON.parse(stored) : [];
};

const saveWatchlist = (items) => {
  localStorage.setItem("watchlist", JSON.stringify(items));
};

const watchlistSlice = createSlice({
  name: "watchlist",
  initialState: {
    items: getStoredWatchlist()
  },
  reducers: {
    addToWatchlist: (state, action) => {
      const movie = action.payload;

      const alreadyExists = state.items.some(
        (item) => item.id === movie.id
      );

      if (!alreadyExists) {
        state.items.push(movie);
        saveWatchlist(state.items);
      }
    },

    removeFromWatchlist: (state, action) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );

      saveWatchlist(state.items);
    }
  }
});

export const {
  addToWatchlist,
  removeFromWatchlist
} = watchlistSlice.actions;

export default watchlistSlice.reducer;