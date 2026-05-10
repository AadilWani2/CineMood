import express from "express";
import {
  getTrendingMoviesHandler,
  getUpcomingMoviesHandler,
  getTopRatedMoviesHandler,
  getBollywoodMoviesHandler,
  getHollywoodMoviesHandler,
  searchMoviesHandler,
  getMovieDetailsHandler,
  getMovieTrailerHandler,
  getSimilarMoviesHandler,
  getActorMoviesHandler
} from "../controllers/movie.controller.js";

const router = express.Router();

router.get("/trending", getTrendingMoviesHandler);
router.get("/upcoming", getUpcomingMoviesHandler);
router.get("/top-rated", getTopRatedMoviesHandler);
router.get("/bollywood", getBollywoodMoviesHandler);
router.get("/hollywood", getHollywoodMoviesHandler);
router.get("/search", searchMoviesHandler);
router.get("/actor/:id/movies", getActorMoviesHandler);
router.get("/:id/trailer", getMovieTrailerHandler);
router.get("/:id/similar", getSimilarMoviesHandler);
router.get("/:id", getMovieDetailsHandler);

export default router;