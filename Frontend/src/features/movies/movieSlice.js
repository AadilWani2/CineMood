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

const initialState = {
  trending: [],
  upcoming: [],
  topRated: [],
  bollywood: [],
  hollywood: [],
  searchResults: [],
  searchPeople: [],
  actorMovies: [],
  totalPages: 1,
  selectedMovie: null,
  trailer: null,
  similarMovies: [],
  loading: false,
  error: null
};

const movieSlice = createSlice({
  name: "movies",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Trending
      .addCase(fetchTrendingMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.trending = action.payload;
      })
      .addCase(fetchTrendingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Upcoming
      .addCase(fetchUpcomingMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUpcomingMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.upcoming = action.payload;
      })
      .addCase(fetchUpcomingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Top Rated
      .addCase(fetchTopRatedMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTopRatedMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.topRated = action.payload;
      })
      .addCase(fetchTopRatedMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Bollywood
      .addCase(fetchBollywoodMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBollywoodMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.bollywood = action.payload;
      })
      .addCase(fetchBollywoodMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Hollywood
      .addCase(fetchHollywoodMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHollywoodMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.hollywood = action.payload;
      })
      .addCase(fetchHollywoodMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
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