import {
  createAsyncThunk,
  createSlice
} from "@reduxjs/toolkit";
import { movieApi } from "./services/movieApi";

export const fetchTrendingMovies = createAsyncThunk(
  "movies/fetchTrendingMovies",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getTrendingMovies();
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch trending movies"
      );
    }
  }
);

export const fetchUpcomingMovies = createAsyncThunk(
  "movies/fetchUpcomingMovies",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getUpcomingMovies();
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch upcoming movies"
      );
    }
  }
);

export const fetchTopRatedMovies = createAsyncThunk(
  "movies/fetchTopRatedMovies",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getTopRatedMovies();
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch top rated movies"
      );
    }
  }
);

export const fetchBollywoodMovies = createAsyncThunk(
  "movies/fetchBollywoodMovies",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getBollywoodMovies();
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch Bollywood movies"
      );
    }
  }
);

export const fetchHollywoodMovies = createAsyncThunk(
  "movies/fetchHollywoodMovies",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getHollywoodMovies();
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch Hollywood movies"
      );
    }
  }
);

export const searchMovies = createAsyncThunk(
  "movies/searchMovies",
  async (payload, thunkAPI) => {
    try {
      let query = "";
      let page = 1;

      if (typeof payload === "string") {
        query = payload.trim();
      } else if (payload && typeof payload === "object") {
        query = (payload.query || "").trim();
        page = payload.page || 1;
      }

      if (!query) return { results: [], people: [], totalPages: 1 };

      const data = await movieApi.searchMovies(query, page);
      return {
        results: data.results || [],
        people: data.people || [],
        totalPages: Math.min(data.total_pages || 1, 500)
      };
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to search movies"
      );
    }
  }
);

export const fetchActorMovies = createAsyncThunk(
  "movies/fetchActorMovies",
  async (actorId, thunkAPI) => {
    try {
      const data = await movieApi.getActorMovies(actorId);
      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch actor movies"
      );
    }
  }
);

export const fetchMovieDetails = createAsyncThunk(
  "movies/fetchMovieDetails",
  async (movieId, thunkAPI) => {
    try {
      return await movieApi.getMovieDetails(movieId);
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Failed to fetch movie details."
      );
    }
  }
);

export const fetchHomeFeed = createAsyncThunk(
  "movies/fetchHomeFeed",
  async (_, thunkAPI) => {
    try {
      const data = await movieApi.getHomeFeed();
      return data;
    } catch (feedError) {
      // Fallback: fetch individual endpoints in parallel if unified fails
      try {
        const [trending, upcoming, topRated, bollywood, hollywood] = await Promise.all([
          movieApi.getTrendingMovies(),
          movieApi.getUpcomingMovies(),
          movieApi.getTopRatedMovies(),
          movieApi.getBollywoodMovies(),
          movieApi.getHollywoodMovies()
        ]);
        return {
          trending: trending.results || [],
          upcoming: upcoming.results || [],
          topRated: topRated.results || [],
          bollywood: bollywood.results || [],
          hollywood: hollywood.results || []
        };
      } catch (fallbackError) {
        return thunkAPI.rejectWithValue(
          feedError.response?.data?.message || fallbackError.response?.data?.message || "Failed to fetch home feed"
        );
      }
    }
  }
);

const CACHE_KEY = "cinemood_home_cache_v1";

const getCachedHomeMovies = () => {
  try {
    const raw = typeof window !== "undefined" ? localStorage.getItem(CACHE_KEY) : null;
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed?.trending) && parsed.trending.length > 0) {
      return parsed;
    }
  } catch (e) {
    console.warn("Failed to load cached home movies:", e);
  }
  return null;
};

const saveCachedHomeMovies = (data) => {
  try {
    if (typeof window !== "undefined") {
      localStorage.setItem(
        CACHE_KEY,
        JSON.stringify({
          trending: data.trending || [],
          upcoming: data.upcoming || [],
          topRated: data.topRated || [],
          bollywood: data.bollywood || [],
          hollywood: data.hollywood || [],
          timestamp: Date.now()
        })
      );
    }
  } catch (e) {
    console.warn("Failed to save home movies to localStorage:", e);
  }
};

const initialCached = getCachedHomeMovies();

const initialState = {
  trending: initialCached?.trending || [],
  upcoming: initialCached?.upcoming || [],
  topRated: initialCached?.topRated || [],
  bollywood: initialCached?.bollywood || [],
  hollywood: initialCached?.hollywood || [],
  searchResults: [],
  searchPeople: [],
  actorMovies: [],
  totalPages: 1,
  selectedMovie: null,
  trailer: null,
  similarMovies: [],
  loading: !initialCached,
  isBackgroundSyncing: false,
  error: null
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Unified Home Feed
      .addCase(fetchHomeFeed.pending, (state) => {
        if (state.trending.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchHomeFeed.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (action.payload?.trending?.length) state.trending = action.payload.trending;
        if (action.payload?.upcoming?.length) state.upcoming = action.payload.upcoming;
        if (action.payload?.topRated?.length) state.topRated = action.payload.topRated;
        if (action.payload?.bollywood?.length) state.bollywood = action.payload.bollywood;
        if (action.payload?.hollywood?.length) state.hollywood = action.payload.hollywood;

        saveCachedHomeMovies({
          trending: state.trending,
          upcoming: state.upcoming,
          topRated: state.topRated,
          bollywood: state.bollywood,
          hollywood: state.hollywood
        });
      })
      .addCase(fetchHomeFeed.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.trending.length === 0) {
          state.error = action.payload;
        }
      })

      // Trending
      .addCase(fetchTrendingMovies.pending, (state) => {
        if (state.trending.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        state.trending = action.payload;
        saveCachedHomeMovies({ ...state, trending: action.payload });
      })
      .addCase(fetchTrendingMovies.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.trending.length === 0) {
          state.error = action.payload;
        }
      })

      // Upcoming
      .addCase(fetchUpcomingMovies.pending, (state) => {
        if (state.upcoming.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchUpcomingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        state.upcoming = action.payload;
        saveCachedHomeMovies({ ...state, upcoming: action.payload });
      })
      .addCase(fetchUpcomingMovies.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.upcoming.length === 0) {
          state.error = action.payload;
        }
      })

      // Top Rated
      .addCase(fetchTopRatedMovies.pending, (state) => {
        if (state.topRated.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchTopRatedMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        state.topRated = action.payload;
        saveCachedHomeMovies({ ...state, topRated: action.payload });
      })
      .addCase(fetchTopRatedMovies.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.topRated.length === 0) {
          state.error = action.payload;
        }
      })

      // Bollywood
      .addCase(fetchBollywoodMovies.pending, (state) => {
        if (state.bollywood.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchBollywoodMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        state.bollywood = action.payload;
        saveCachedHomeMovies({ ...state, bollywood: action.payload });
      })
      .addCase(fetchBollywoodMovies.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.bollywood.length === 0) {
          state.error = action.payload;
        }
      })

      // Hollywood
      .addCase(fetchHollywoodMovies.pending, (state) => {
        if (state.hollywood.length === 0) {
          state.loading = true;
        } else {
          state.isBackgroundSyncing = true;
        }
        state.error = null;
      })
      .addCase(fetchHollywoodMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        state.hollywood = action.payload;
        saveCachedHomeMovies({ ...state, hollywood: action.payload });
      })
      .addCase(fetchHollywoodMovies.rejected, (state, action) => {
        state.loading = false;
        state.isBackgroundSyncing = false;
        if (state.hollywood.length === 0) {
          state.error = action.payload;
        }
      })

      // Search
      .addCase(searchMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.searchResults = action.payload.results;
        state.searchPeople = action.payload.people || [];
        state.totalPages = action.payload.totalPages;
      })
      .addCase(searchMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchActorMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchActorMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.actorMovies = action.payload;
      })
      .addCase(fetchActorMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Movie Details
      .addCase(fetchMovieDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.selectedMovie = action.payload?.movie || null;
        state.trailer = action.payload?.trailer || null;
        state.similarMovies = action.payload?.similarMovies || [];
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong.";
      });
  }
});

export default movieSlice.reducer;