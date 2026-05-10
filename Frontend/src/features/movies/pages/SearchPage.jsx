import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { searchMovies } from "../movieSlice";
import MovieGrid from "../components/MovieGrid";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  const query = searchParams.get("q") || "";

  const { searchResults, loading, error } = useSelector(
    (state) => state.movies
  );

  useEffect(() => {
    if (query.trim()) {
      dispatch(searchMovies(query));
    }
  }, [dispatch, query]);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-bold">
        Search Results for: \"{query}\"
      </h1>

      {loading && <p>Searching movies...</p>}

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {!loading && !error && (
        <MovieGrid movies={searchResults} />
      )}
    </div>
  );
}

export default SearchPage;