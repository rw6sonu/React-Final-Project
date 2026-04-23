import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchMoviesAPI, fetchMovieDetailsAPI } from "./movieApi";

export const fetchMovies = createAsyncThunk(
  "movies/fetchMovies",
  async (query) => {
    const res = await fetchMoviesAPI(query);
    return res.data.Search || [];
  }
);

export const fetchMovieDetails = createAsyncThunk(
  "movies/fetchDetails",
  async (id) => {
    const res = await fetchMovieDetailsAPI(id);
    return res.data;
  }
);

const movieSlice = createSlice({
  name: "movies",
  initialState: {
    list: [],
    details: null,
    loading: false,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.loading = false;
      })

      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        state.details = action.payload;
      });
  },
});

export default movieSlice.reducer;