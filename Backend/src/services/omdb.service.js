import axios from "axios";
import { env } from "../config/env.js";

export const getOmdbDataByTitle =
  async (title, year) => {
    if (!env.OMDB_API_KEY) {
      return null;
    }

    const params = {
      apikey: env.OMDB_API_KEY,
      t: title
    };

    if (year) {
      params.y = year;
    }

    const response =
      await axios.get(
        "https://www.omdbapi.com/",
        { params }
      );

    const data = response.data;

    if (
      !data ||
      data.Response === "False"
    ) {
      return null;
    }

    return data;
  };