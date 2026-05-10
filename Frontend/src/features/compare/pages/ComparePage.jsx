import { useState } from "react";
import { movieApi } from "../../movies/services/movieApi";

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

const FALLBACK_POSTER =
  "https://dummyimage.com/500x750/e5e7eb/6b7280&text=No+Image";

function ComparePage() {
  const [queryOne, setQueryOne] =
    useState("");
  const [queryTwo, setQueryTwo] =
    useState("");

  const [movieOne, setMovieOne] =
    useState(null);
  const [movieTwo, setMovieTwo] =
    useState(null);

  const [loading, setLoading] =
    useState(false);
  const [error, setError] =
    useState("");

  const fetchMovieByName = async (
    query
  ) => {
    const normalizedQuery = query
      .trim()
      .toLowerCase();

    if (!normalizedQuery) {
      return null;
    }

    const searchData =
      await movieApi.searchMovies(
        normalizedQuery,
        1
      );

    const firstResult =
      searchData.results?.[0];

    if (!firstResult) {
      return null;
    }

    const movieDetails =
      await movieApi.getMovieDetails(
        firstResult.id
      );

    return movieDetails;
  };

  const handleCompare = async () => {
    if (
      !queryOne.trim() ||
      !queryTwo.trim()
    ) {
      setError(
        "Please enter both movie names."
      );
      return;
    }

    try {
      setLoading(true);
      setError("");

      const [first, second] =
        await Promise.all([
          fetchMovieByName(queryOne),
          fetchMovieByName(queryTwo)
        ]);

      if (!first || !second) {
        setError(
          "One or both movies could not be found."
        );
        setMovieOne(null);
        setMovieTwo(null);
        return;
      }

      setMovieOne(first);
      setMovieTwo(second);
    } catch {
      setError(
        "Failed to compare movies."
      );
      setMovieOne(null);
      setMovieTwo(null);
    } finally {
      setLoading(false);
    }
  };

  const renderMovieCard = (movie) => {
    if (!movie) {
      return null;
    }

    const posterUrl =
      movie.poster_path
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : FALLBACK_POSTER;

    const imdbRating =
      movie.externalRatings?.find(
        (rating) =>
          rating.Source ===
          "Internet Movie Database"
      );

    const rottenRating =
      movie.externalRatings?.find(
        (rating) =>
          rating.Source ===
          "Rotten Tomatoes"
      );

    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow overflow-hidden">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full aspect-[2/3] object-cover"
        />

        <div className="p-6 space-y-4">
          <h2 className="text-2xl font-bold">
            {movie.title}
          </h2>

          <p className="text-gray-500 dark:text-gray-300">
            {movie.release_date || "N/A"}
          </p>

          <div className="space-y-1 text-sm">
            <p>
              <strong>TMDb Rating:</strong>{" "}
              {movie.vote_average
                ? movie.vote_average.toFixed(
                    1
                  )
                : "N/A"}
            </p>

            <p>
              <strong>Runtime:</strong>{" "}
              {movie.runtime
                ? `${movie.runtime} min`
                : "N/A"}
            </p>

            <p>
              <strong>Genres:</strong>{" "}
              {movie.genres?.length
                ? movie.genres
                    .map(
                      (genre) =>
                        genre.name
                    )
                    .join(", ")
                : "N/A"}
            </p>

            {imdbRating && (
              <p>
                <strong>IMDb:</strong>{" "}
                {imdbRating.Value}
              </p>
            )}

            {rottenRating && (
              <p>
                <strong>
                  Rotten Tomatoes:
                </strong>{" "}
                {rottenRating.Value}
              </p>
            )}
          </div>

          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {movie.overview ||
              "No overview available."}
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">
          Compare Movies
        </h1>

        <p className="text-gray-500 dark:text-gray-300">
          Search for any two movies and compare them side by side.
        </p>
      </header>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            value={queryOne}
            onChange={(e) =>
              setQueryOne(
                e.target.value
              )
            }
            placeholder="First movie (e.g. Inception)"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent"
          />

          <input
            type="text"
            value={queryTwo}
            onChange={(e) =>
              setQueryTwo(
                e.target.value
              )
            }
            placeholder="Second movie (e.g. Interstellar)"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent"
          />
        </div>

        <button
          type="button"
          onClick={handleCompare}
          disabled={loading}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl font-semibold transition"
        >
          {loading
            ? "Comparing..."
            : "Compare Movies"}
        </button>

        {error && (
          <p className="text-red-500">
            {error}
          </p>
        )}
      </div>

      {movieOne && movieTwo && (
        <div className="grid lg:grid-cols-2 gap-8">
          {renderMovieCard(movieOne)}
          {renderMovieCard(movieTwo)}
        </div>
      )}
    </div>
  );
}

export default ComparePage;