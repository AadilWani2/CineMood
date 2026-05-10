import { useState } from "react";
import MovieGrid from "../../movies/components/MovieGrid";
import { movieApi } from "../../movies/services/movieApi";

const GENRE_OPTIONS = [
  { label: "Action", query: "action" },
  { label: "Comedy", query: "comedy" },
  { label: "Drama", query: "drama" },
  { label: "Romance", query: "romance" },
  { label: "Horror", query: "horror" },
  {
    label: "Science Fiction",
    query: "science fiction"
  }
];

const MOOD_OPTIONS = [
  "Happy",
  "Sad",
  "Excited",
  "Relaxing",
  "Scary"
];

function QuizForm() {
  const [mood, setMood] =
    useState("Happy");
  const [genre, setGenre] =
    useState("action");
  const [runtime, setRuntime] =
    useState("any");

  const [
    recommendations,
    setRecommendations
  ] = useState([]);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");

      const searchData =
        await movieApi.searchMovies(
          genre,
          1
        );

      let movies =
        searchData.results || [];

      if (runtime === "short") {
        movies = movies.slice(0, 10);
      }

      if (mood === "Scary") {
        movies = [...movies].reverse();
      }

      setRecommendations(
        movies.slice(0, 12)
      );
    } catch {
      setError(
        "Failed to fetch recommendations."
      );
      setRecommendations([]);
    } finally {
      setLoading(false);
    }
  };

  const selectClasses =
    "w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white";

  return (
    <div className="space-y-8">
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 space-y-6"
      >
        <div>
          <label className="block mb-2 font-medium">
            What mood are you in?
          </label>

          <select
            value={mood}
            onChange={(e) =>
              setMood(e.target.value)
            }
            className={selectClasses}
          >
            {MOOD_OPTIONS.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            What genre do you prefer?
          </label>

          <select
            value={genre}
            onChange={(e) =>
              setGenre(e.target.value)
            }
            className={selectClasses}
          >
            {GENRE_OPTIONS.map(
              (option) => (
                <option
                  key={option.query}
                  value={option.query}
                >
                  {option.label}
                </option>
              )
            )}
          </select>
        </div>

        <div>
          <label className="block mb-2 font-medium">
            How much time do you have?
          </label>

          <select
            value={runtime}
            onChange={(e) =>
              setRuntime(
                e.target.value
              )
            }
            className={selectClasses}
          >
            <option value="any">
              Any Length
            </option>
            <option value="short">
              Under 2 Hours
            </option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white rounded-xl font-semibold transition"
        >
          {loading
            ? "Finding Movies..."
            : "Get Recommendations"}
        </button>

        {error && (
          <p className="text-red-500">
            {error}
          </p>
        )}
      </form>

      {recommendations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-3xl font-bold">
            Recommended Movies
          </h2>

          <MovieGrid
            movies={recommendations}
          />
        </section>
      )}
    </div>
  );
}

export default QuizForm;