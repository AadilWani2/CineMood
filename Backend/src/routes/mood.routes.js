import express from "express";
import { getMoodMoviesHandler } from "../controllers/mood.controller.js";

const router = express.Router();

router.get("/:category", getMoodMoviesHandler);

export default router;