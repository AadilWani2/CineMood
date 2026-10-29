import axios from "axios";
import { env } from "../config/env.js";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

/*
TMDb Genre IDs
28 = Action
12 = Adventure
14 = Fantasy
16 = Animation
18 = Drama
27 = Horror
35 = Comedy
53 = Thriller
878 = Science Fiction
9648 = Mystery
10749 = Romance
10751 = Family
*/

const CATEGORY_GENRES = {
  // Current frontend slugs
  happy: "35,10751,16",         // Comedy, Family, Animation
  sad: "18",                    // Drama
  romantic: "10749,35",         // Romance, Comedy
  action: "28,12,878",          // Action, Adventure, Sci-Fi
  horror: "27,53",              // Horror, Thriller
  family: "10751,16,14",        // Family, Animation, Fantasy
  "mind-bending": "878,9648,53",// Sci-Fi, Mystery, Thriller

  // Legacy aliases (for backward compatibility)
  excited: "28,12,878",
  scary: "27,53",
  relaxing: "16,10751,14"
};

import { cachedFetch } from "./tmdb.service.js";

export const getMoodMovies = async (category) => {
  const normalizedCategory = String(category || "")
    .trim()
    .toLowerCase();

  const genres = CATEGORY_GENRES[normalizedCategory];

  if (!genres) {
    throw new Error("Invalid category");
  }

  return cachedFetch(`mood_${normalizedCategory}`, async () => {
    const { data } = await axios.get(
      `${TMDB_BASE_URL}/discover/movie`,
      {
        params: {
          api_key: env.TMDB_API_KEY,
          with_genres: genres,
          sort_by: "popularity.desc",
          include_adult: false,
          vote_count_gte: 100,
          page: 1
        }
      }
    );
    return data;
  }, 30 * 60 * 1000);
};
