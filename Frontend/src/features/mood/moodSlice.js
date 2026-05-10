import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import apiClient from "../shared/services/apiClient";

export const fetchMoodMovies = createAsyncThunk(
  "mood/fetchMoodMovies",
  async (category, thunkAPI) => {
    try {
      const { data } = await apiClient.get(
        `/mood/${category}`
      );

      return data.results || [];
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message ||
          "Failed to fetch category movies"
      );
    }
  }
);

const moodSlice = createSlice({
  name: "mood",
  initialState: {
    movies: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMoodMovies.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchMoodMovies.fulfilled,
        (state, action) => {
          state.loading = false;
          state.movies = action.payload;
        }
      )
      .addCase(
        fetchMoodMovies.rejected,
        (state, action) => {
          state.loading = false;
          state.error = action.payload;
        }
      );
  }
});

export default moodSlice.reducer;