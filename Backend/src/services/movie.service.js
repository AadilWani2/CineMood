import axios from "axios";
import { env } from "../config/env.js";
import { getRatingsByImdbId } from "./omdb.service.js";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const getTrendingMovies = async () => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/trending/movie/week`,
    {
      params: {
        api_key: env.TMDB_API_KEY
      }
    }
  );

  return data;
};

export const getUpcomingMovies = async () => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/upcoming`,
    {
      params: {
        api_key: env.TMDB_API_KEY,
        region: "IN"
      }
    }
  );

  return data;
};

export const getTopRatedMovies = async () => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/top_rated`,
    {
      params: {
        api_key: env.TMDB_API_KEY
      }
    }
  );

  return data;
};

export const getBollywoodMovies = async () => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/discover/movie`,
    {
      params: {
        api_key: env.TMDB_API_KEY,
        with_original_language: "hi",
        sort_by: "popularity.desc",
        include_adult: false,
        page: 1
      }
    }
  );

  return data;
};

export const getHollywoodMovies = async () => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/discover/movie`,
    {
      params: {
        api_key: env.TMDB_API_KEY,
        with_original_language: "en",
        sort_by: "popularity.desc",
        include_adult: false,
        page: 1
      }
    }
  );

  return data;
};

export const searchMovies = async (query, page = 1) => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/search/movie`,
    {
      params: {
        api_key: env.TMDB_API_KEY,
        query,
        page,
        include_adult: false,
        region: "IN"
      }
    }
  );

  return data;
};

export const getMovieDetails = async (movieId) => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/${movieId}`,
    {
      params: {
        api_key: env.TMDB_API_KEY
      }
    }
  );

  const externalRatings = data.imdb_id
    ? await getRatingsByImdbId(data.imdb_id)
    : [];

  return {
    ...data,
    externalRatings
  };
};

export const getMovieTrailer = async (movieId) => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/${movieId}/videos`,
    {
      params: {
        api_key: env.TMDB_API_KEY
      }
    }
  );

  const trailer =
    data.results.find(
      (video) =>
        video.site === "YouTube" &&
        video.type === "Trailer"
    ) || data.results[0];

  return trailer || null;
};

export const getSimilarMovies = async (movieId) => {
  const { data } = await axios.get(
    `${TMDB_BASE_URL}/movie/${movieId}/similar`,
    {
      params: {
        api_key: env.TMDB_API_KEY,
        region: "IN"
      }
    }
  );

  return data;
};