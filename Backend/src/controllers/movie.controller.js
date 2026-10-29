import * as tmdbService from "../services/tmdb.service.js";
import { getOmdbDataByTitle } from "../services/omdb.service.js";

const getResults = (data) => {
  if (Array.isArray(data)) {
    return data;
  }

  if (Array.isArray(data?.results)) {
    return data.results;
  }

  return [];
};

const callFirstExisting = async (
  functionNames,
  fallbackFunctionNames = []
) => {
  for (const functionName of functionNames) {
    const fn = tmdbService[functionName];

    if (typeof fn === "function") {
      return await fn();
    }
  }

  for (const functionName of fallbackFunctionNames) {
    const fn = tmdbService[functionName];

    if (typeof fn === "function") {
      return await fn();
    }
  }

  return [];
};

export const getTrendingMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const data = await callFirstExisting([
      "getTrendingMovies",
      "getTrendingMoviesData",
      "fetchTrendingMovies"
    ]);

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};

export const getUpcomingMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const data = await callFirstExisting(
      [
        "getUpcomingMovies",
        "getUpcomingMoviesData",
        "fetchUpcomingMovies"
      ],
      [
        "getTrendingMovies",
        "getTrendingMoviesData"
      ]
    );

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};

export const getTopRatedMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const data = await callFirstExisting(
      [
        "getTopRatedMovies",
        "getTopRatedMoviesData",
        "fetchTopRatedMovies",
        "getTopMovies"
      ],
      [
        "getTrendingMovies",
        "getTrendingMoviesData"
      ]
    );

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};

export const getBollywoodMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const data = await callFirstExisting(
      [
        "getBollywoodMovies",
        "getBollywoodMoviesData",
        "fetchBollywoodMovies"
      ],
      [
        "getTrendingMovies",
        "getTrendingMoviesData"
      ]
    );

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};

export const getHollywoodMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const data = await callFirstExisting(
      [
        "getHollywoodMovies",
        "getHollywoodMoviesData",
        "fetchHollywoodMovies"
      ],
      [
        "getTrendingMovies",
        "getTrendingMoviesData"
      ]
    );

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};

export const getHomeFeedHandler = async (req, res, next) => {
  try {
    const [trending, upcoming, topRated, bollywood, hollywood] = await Promise.all([
      callFirstExisting(["getTrendingMovies", "getTrendingMoviesData", "fetchTrendingMovies"]),
      callFirstExisting(["getUpcomingMovies", "getUpcomingMoviesData", "fetchUpcomingMovies"], ["getTrendingMovies", "getTrendingMoviesData"]),
      callFirstExisting(["getTopRatedMovies", "getTopRatedMoviesData", "fetchTopRatedMovies", "getTopMovies"], ["getTrendingMovies", "getTrendingMoviesData"]),
      callFirstExisting(["getBollywoodMovies", "getBollywoodMoviesData", "fetchBollywoodMovies"], ["getTrendingMovies", "getTrendingMoviesData"]),
      callFirstExisting(["getHollywoodMovies", "getHollywoodMoviesData", "fetchHollywoodMovies"], ["getTrendingMovies", "getTrendingMoviesData"])
    ]);

    res.status(200).json({
      trending: getResults(trending),
      upcoming: getResults(upcoming),
      topRated: getResults(topRated),
      bollywood: getResults(bollywood),
      hollywood: getResults(hollywood)
    });
  } catch (error) {
    next(error);
  }
};

export const searchMoviesHandler = async (req, res, next) => {
  try {
    const query = req.query.query || req.query.q || "";
    const page = Number(req.query.page || 1);

    if (!query) {
      return res.status(200).json({ results: [], people: [], page: 1, total_pages: 1, total_results: 0 });
    }

    // Search for movies AND people
    const [movieData, personData] = await Promise.all([
      tmdbService.searchMovies(query, Number(page)),
      tmdbService.searchPeople(query)
    ]);

    res.status(200).json({
      page: Number(page),
      results: movieData.results || [],
      people: personData.results || [],
      total_pages: movieData.total_pages || 1,
      total_results: movieData.total_results || 0
    });
  } catch (error) {
    console.error("Search Handler Error:", error);
    next(error);
  }
};

export const getActorMoviesHandler = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [credits, details] = await Promise.all([
      tmdbService.getPersonMovieCredits(id),
      tmdbService.getPersonDetails(id)
    ]);
    
    // Sort by popularity and return the movies
    const movies = (credits.cast || [])
      .sort((a, b) => b.popularity - a.popularity);

    res.status(200).json({
      results: movies,
      details: details
    });
  } catch (error) {
    next(error);
  }
};

export const getMovieDetailsHandler = async (req, res, next) => {
  try {
    const detailsFunction = tmdbService.getMovieDetails || tmdbService.fetchMovieDetails;
    const creditsFunction = tmdbService.getMovieCredits || tmdbService.fetchMovieCredits;
    const videosFunction = tmdbService.getMovieVideos || tmdbService.fetchMovieVideos;
    const similarFunction = tmdbService.getSimilarMovies || tmdbService.fetchSimilarMovies;
    const providersFunction = tmdbService.getMovieWatchProviders || tmdbService.fetchMovieWatchProviders;

    if (typeof detailsFunction !== "function") {
      throw new Error("Movie details function not found in tmdb.service.js");
    }

    const { id } = req.params;

    // Phase 1: Fetch everything that only requires the TMDB ID in parallel
    const [movieRes, creditsRes, videosRes, similarRes, providersRes] = await Promise.allSettled([
      detailsFunction(id),
      typeof creditsFunction === "function" ? creditsFunction(id) : Promise.resolve({ cast: [], crew: [] }),
      typeof videosFunction === "function" ? videosFunction(id) : Promise.resolve({ results: [] }),
      typeof similarFunction === "function" ? similarFunction(id) : Promise.resolve({ results: [] }),
      typeof providersFunction === "function" ? providersFunction(id) : Promise.resolve({ results: {} })
    ]);

    // Extract values safely
    const movie = movieRes.status === "fulfilled" ? movieRes.value : null;
    if (!movie) {
      throw new Error("Failed to fetch movie details from TMDB");
    }

    const credits = creditsRes.status === "fulfilled" ? creditsRes.value : { cast: [], crew: [] };
    const videos = videosRes.status === "fulfilled" ? videosRes.value : { results: [] };
    const similarMovies = similarRes.status === "fulfilled" ? getResults(similarRes.value) : [];
    const providerData = providersRes.status === "fulfilled" ? providersRes.value : { results: {} };

    // Phase 2: Now that we have the title, fetch OMDb data
    let omdb = null;
    try {
      const year = movie.release_date?.slice(0, 4);
      omdb = await getOmdbDataByTitle(movie.title, year);
    } catch (e) {
      console.error("OMDb fetch failed:", e.message);
    }

    // Process Trailer
    const trailer = getResults(videos).find(
      (video) => video.site === "YouTube" && video.type === "Trailer"
    ) || null;

    // Process Watch Providers
    const india = providerData?.results?.IN;
    let watchProviders = [
      ...(india?.flatrate || []),
      ...(india?.rent || []),
      ...(india?.buy || [])
    ];
    watchProviders = Array.from(
      new Map(watchProviders.map((p) => [p.provider_id, p])).values()
    );

    res.status(200).json({
      movie: {
        ...movie,
        credits,
        omdb,
        externalRatings: omdb?.Ratings || [],
        awards: omdb?.Awards || null,
        watchProviders
      },
      trailer,
      similarMovies
    });
  } catch (error) {
    next(error);
  }
};

export const getMovieTrailerHandler = async (
  req,
  res,
  next
) => {
  try {
    const videosFunction =
      tmdbService.getMovieVideos ||
      tmdbService.fetchMovieVideos;

    if (typeof videosFunction !== "function") {
      return res.status(200).json(null);
    }

    const videos =
      await videosFunction(req.params.id);

    const trailer =
      getResults(videos).find(
        (video) =>
          video.site === "YouTube" &&
          video.type === "Trailer"
      ) || null;

    res.status(200).json(trailer);
  } catch (error) {
    next(error);
  }
};

export const getSimilarMoviesHandler = async (
  req,
  res,
  next
) => {
  try {
    const similarFunction =
      tmdbService.getSimilarMovies ||
      tmdbService.fetchSimilarMovies;

    if (typeof similarFunction !== "function") {
      return res.status(200).json({
        results: []
      });
    }

    const data =
      await similarFunction(req.params.id);

    res.status(200).json({
      results: getResults(data)
    });
  } catch (error) {
    next(error);
  }
};