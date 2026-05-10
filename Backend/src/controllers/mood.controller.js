import { getMoodMovies } from "../services/mood.service.js";

export const getMoodMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const { category } = req.params;
    const data = await getMoodMovies(category);
    res.json(data);
  } catch (error) {
    next(error);
  }
};