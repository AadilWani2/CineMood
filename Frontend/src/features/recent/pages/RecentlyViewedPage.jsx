import { useDispatch, useSelector } from "react-redux";
import MovieGrid from "../../movies/components/MovieGrid";
import { clearRecentlyViewed } from "../recentSlice";

function RecentlyViewedPage() {
  const dispatch = useDispatch();

  const recentMovies = useSelector(
    (state) => state.recent.movies
  );

  const handleClear = () => {
    dispatch(clearRecentlyViewed());
  };

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">
              Recently Viewed
            </h1>

            <p className="text-gray-500 dark:text-gray-300">
              Movies you have opened recently.
            </p>
          </div>

          {recentMovies.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition"
            >
              Clear History
            </button>
          )}
        </div>
      </header>

      {recentMovies.length === 0 ? (
        <p>No recently viewed movies.</p>
      ) : (
        <MovieGrid movies={recentMovies} />
      )}
    </div>
  );
}

export default RecentlyViewedPage;