import apiClient from "../../shared/services/apiClient";

export const movieApi = {
  getHomeFeed: async () => {
    const { data } = await apiClient.get("/movies/home-feed");
    return data;
  },

  getTrendingMovies: async () => {
    const { data } = await apiClient.get("/movies/trending");
    return data;
  },

  getUpcomingMovies: async () => {
    const { data } = await apiClient.get("/movies/upcoming");
    return data;
  },

  getTopRatedMovies: async () => {
    const { data } = await apiClient.get("/movies/top-rated");
    return data;
  },

  getBollywoodMovies: async () => {
    const { data } = await apiClient.get("/movies/bollywood");
    return data;
  },

  getHollywoodMovies: async () => {
    const { data } = await apiClient.get("/movies/hollywood");
    return data;
  },

  searchMovies: async (query, page = 1) => {
    const { data } = await apiClient.get("/movies/search", {
      params: {
        query,
        page
      }
    });

    return data;
  },

  getActorMovies: async (actorId) => {
    const { data } = await apiClient.get(`/movies/actor/${actorId}/movies`);
    return data;
  },

  getMovieDetails: async (movieId) => {
    const { data } = await apiClient.get(`/movies/${movieId}`);
    return data;
  },

  getMovieTrailer: async (movieId) => {
    const { data } = await apiClient.get(
      `/movies/${movieId}/trailer`
    );
    return data;
  },

  getSimilarMovies: async (movieId) => {
    const { data } = await apiClient.get(
      `/movies/${movieId}/similar`
    );
    return data;
  }
};