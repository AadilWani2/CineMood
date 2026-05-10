import { configureStore } from "@reduxjs/toolkit";

import moviesReducer from "../features/movies/movieSlice";
import moodReducer from "../features/mood/moodSlice";
import watchlistReducer from "../features/watchlist/watchlistSlice";
import recentReducer from "../features/recent/recentSlice";
import notesReducer from "../features/notes/notesSlice";
import favoritesReducer from "../features/favorites/favoriteSlice";
import authReducer from "../features/auth/authSlice";

const store = configureStore({
  reducer: {
    movies: moviesReducer,
    mood: moodReducer,
    watchlist: watchlistReducer,
    recent: recentReducer,
    notes: notesReducer,
    favorites: favoritesReducer,
    auth: authReducer
  }
});

export default store;