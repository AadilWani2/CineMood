import axios from "axios";
import { env } from "../config/env.js";

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: env.TMDB_API_KEY
  }
});

export const searchMovies = async (query, page = 1) => {
  const { data } = await tmdbApi.get("/search/movie", {
    params: { query, page }
  });
  return data;
};

export const searchPeople = async (query) => {
  const { data } = await tmdbApi.get("/search/person", {
    params: { query }
  });
  return data;
};

export const getPersonMovieCredits = async (personId) => {
  const { data } = await tmdbApi.get(`/person/${personId}/movie_credits`);
  return data;
};

export const getPersonDetails = async (personId) => {
  const { data } = await tmdbApi.get(`/person/${personId}`);
  return data;
};

export const getTrendingMovies = async () => {
  const { data } = await tmdbApi.get("/trending/movie/week");
  return data;
};

export const getUpcomingMovies = async () => {
  const { data } = await tmdbApi.get("/movie/upcoming", {
    params: { region: "IN" }
  });
  return data;
};

export const getMovieDetails = async (movieId) => {
  const { data } = await tmdbApi.get(`/movie/${movieId}`);
  return data;
};

export const getMovieVideos = async (movieId) => {
  const { data } = await tmdbApi.get(`/movie/${movieId}/videos`);
  return data;
};

export const getSimilarMovies = async (movieId) => {
  const { data } = await tmdbApi.get(`/movie/${movieId}/similar`);
  return data;
};

export const getMovieCredits = async (movieId) => {
  const { data } = await tmdbApi.get(`/movie/${movieId}/credits`);
  return data;
};

export const getMovieWatchProviders = async (movieId) => {
  const { data } = await tmdbApi.get(`/movie/${movieId}/watch/providers`);
  return data;
};

export const getBollywoodMovies = async () => {
  const { data } = await tmdbApi.get("/discover/movie", {
    params: {
      with_original_language: "hi",
      sort_by: "popularity.desc",
      region: "IN"
    }
  });
  return data;
};

export const getHollywoodMovies = async () => {
  const { data } = await tmdbApi.get("/discover/movie", {
    params: {
      with_original_language: "en",
      sort_by: "popularity.desc"
    }
  });
  return data;
};

export const getTopRatedMovies = async () => {
  const { data } = await tmdbApi.get("/movie/top_rated");
  return data;
};