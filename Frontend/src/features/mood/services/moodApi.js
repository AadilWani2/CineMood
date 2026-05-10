import apiClient from "../../shared/services/apiClient";

export const moodApi = {
  getMoviesByMood: async (mood) => {
    const { data } = await apiClient.get(`/mood/${mood}`);
    return data;
  }
};