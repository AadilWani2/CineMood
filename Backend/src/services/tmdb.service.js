import axios from "axios";
import { env } from "../config/env.js";

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  params: {
    api_key: env.TMDB_API_KEY
  },
  timeout: 10000
});

// High-speed in-memory cache & Promise deduplication to prevent redundant network calls
const cache = new Map();
const inFlightRequests = new Map();

export const cachedFetch = async (cacheKey, fetcher, ttlMs = 20 * 60 * 1000) => {
  const cached = cache.get(cacheKey);
  const now = Date.now();
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  // Promise deduplication: reuse active in-flight request if already pending
  if (inFlightRequests.has(cacheKey)) {
    return inFlightRequests.get(cacheKey);
  }

  const promise = (async () => {
    try {
      const data = await fetcher();
      cache.set(cacheKey, {
        data,
        expiresAt: Date.now() + ttlMs
      });
      return data;
    } finally {
      inFlightRequests.delete(cacheKey);
    }
  })();

  inFlightRequests.set(cacheKey, promise);
  return promise;
};

export const searchMovies = async (query, page = 1) => {
  const normalizedQuery = String(query || "").trim().toLowerCase();
  return cachedFetch(`search_movie_${normalizedQuery}_${page}`, async () => {
    const { data } = await tmdbApi.get("/search/movie", {
      params: { query, page }
    });
    return data;
  }, 10 * 60 * 1000);
};

export const searchPeople = async (query) => {
  const normalizedQuery = String(query || "").trim().toLowerCase();
  return cachedFetch(`search_people_${normalizedQuery}`, async () => {
    const { data } = await tmdbApi.get("/search/person", {
      params: { query }
    });
    return data;
  }, 10 * 60 * 1000);
};

export const getPersonMovieCredits = async (personId) => {
  return cachedFetch(`person_credits_${personId}`, async () => {
    const { data } = await tmdbApi.get(`/person/${personId}/movie_credits`);
    return data;
  }, 60 * 60 * 1000);
};

export const getPersonDetails = async (personId) => {
  return cachedFetch(`person_details_${personId}`, async () => {
    const { data } = await tmdbApi.get(`/person/${personId}`);
    return data;
  }, 60 * 60 * 1000);
};

export const getTrendingMovies = async () => {
  return cachedFetch("trending_week", async () => {
    const { data } = await tmdbApi.get("/trending/movie/week");
    return data;
  }, 30 * 60 * 1000);
};

export const getUpcomingMovies = async () => {
  return cachedFetch("upcoming_in", async () => {
    const { data } = await tmdbApi.get("/movie/upcoming", {
      params: { region: "IN" }
    });
    return data;
  }, 30 * 60 * 1000);
};

export const getMovieDetails = async (movieId) => {
  return cachedFetch(`movie_details_${movieId}`, async () => {
    const { data } = await tmdbApi.get(`/movie/${movieId}`);
    return data;
  }, 60 * 60 * 1000);
};

export const getMovieVideos = async (movieId) => {
  return cachedFetch(`movie_videos_${movieId}`, async () => {
    const { data } = await tmdbApi.get(`/movie/${movieId}/videos`);
    return data;
  }, 60 * 60 * 1000);
};

export const getSimilarMovies = async (movieId) => {
  return cachedFetch(`movie_similar_${movieId}`, async () => {
    const { data } = await tmdbApi.get(`/movie/${movieId}/similar`);
    return data;
  }, 60 * 60 * 1000);
};

export const getMovieCredits = async (movieId) => {
  return cachedFetch(`movie_credits_${movieId}`, async () => {
    const { data } = await tmdbApi.get(`/movie/${movieId}/credits`);
    return data;
  }, 60 * 60 * 1000);
};

export const getMovieWatchProviders = async (movieId) => {
  return cachedFetch(`movie_providers_${movieId}`, async () => {
    const { data } = await tmdbApi.get(`/movie/${movieId}/watch/providers`);
    return data;
  }, 60 * 60 * 1000);
};

export const getBollywoodMovies = async () => {
  return cachedFetch("bollywood_hi", async () => {
    const { data } = await tmdbApi.get("/discover/movie", {
      params: {
        with_original_language: "hi",
        sort_by: "popularity.desc",
        region: "IN"
      }
    });
    return data;
  }, 30 * 60 * 1000);
};

export const getHollywoodMovies = async () => {
  return cachedFetch("hollywood_en", async () => {
    const { data } = await tmdbApi.get("/discover/movie", {
      params: {
        with_original_language: "en",
        sort_by: "popularity.desc"
      }
    });
    return data;
  }, 30 * 60 * 1000);
};

export const getTopRatedMovies = async () => {
  return cachedFetch("top_rated", async () => {
    const { data } = await tmdbApi.get("/movie/top_rated");
    return data;
  }, 60 * 60 * 1000);
};

// Background pre-warming function
export const warmupCache = () => {
  Promise.allSettled([
    getTrendingMovies(),
    getUpcomingMovies(),
    getTopRatedMovies(),
    getBollywoodMovies(),
    getHollywoodMovies()
  ]).then(() => {
    console.log("⚡ [TMDB] In-memory cache pre-warmed successfully!");
  }).catch((err) => {
    console.warn("⚠️ [TMDB] Pre-warm notice:", err?.message);
  });
};