import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { searchMovies } from "../../movies/movieSlice";

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w92";

const FALLBACK_POSTER =
  "https://dummyimage.com/92x138/e5e7eb/6b7280&text=No+Image";

function SearchBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { searchResults } = useSelector(
    (state) => state.movies
  );

  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] =
    useState(false);

  useEffect(() => {
    if (!query.trim()) {
      return;
    }

    const timeout = setTimeout(() => {
      dispatch(searchMovies(query));
      setShowSuggestions(true);
    }, 500);

    return () => clearTimeout(timeout);
  }, [query, dispatch]);

  const handleSelectMovie = (movieId) => {
    navigate(`/movie/${movieId}`);
    setQuery("");
    setShowSuggestions(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!query.trim()) {
      return;
    }

    navigate(`/search?q=${encodeURIComponent(query)}`);
    setQuery("");
    setShowSuggestions(false);
  };

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="relative group">
        <input
          type="text"
          placeholder="Search movies, actors, vibes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => {
            if (searchResults.length > 0) {
              setShowSuggestions(true);
            }
          }}
          className="w-full px-6 py-3 md:py-4 rounded-2xl border-2 border-white/10 bg-white/5 dark:bg-black/20 backdrop-blur-xl text-gray-900 dark:text-white focus:outline-none focus:border-pink-500/50 focus:ring-4 focus:ring-pink-500/10 transition-all duration-300 font-medium placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xl opacity-50">
           🔍
        </div>
      </form>

      {showSuggestions && searchResults.length > 0 && (
        <div className="absolute top-full mt-4 w-full glass rounded-[2rem] shadow-2xl overflow-hidden z-50 max-h-[70vh] overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-300">
          <div className="p-2">
            {searchResults.slice(0, 8).map((movie) => {
              const posterUrl = movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : FALLBACK_POSTER;

              return (
                <button
                  key={movie.id}
                  type="button"
                  onClick={() => handleSelectMovie(movie.id)}
                  className="w-full flex items-center gap-4 p-3 hover:bg-pink-500/10 rounded-xl transition-colors text-left group/item"
                >
                  <img
                    src={posterUrl}
                    alt={movie.title}
                    className="w-12 h-18 object-cover rounded-lg shadow-md group-hover/item:scale-110 transition-transform"
                  />

                  <div className="flex-1">
                    <p className="font-black text-gray-900 dark:text-white group-hover/item:text-pink-500 transition-colors">
                      {movie.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                       <span className="text-xs font-bold text-gray-400">
                         {movie.release_date?.split("-")[0] || "N/A"}
                       </span>
                       <span className="w-1 h-1 bg-gray-600 rounded-full" />
                       <span className="text-xs font-black text-yellow-500">
                         ⭐ {movie.vote_average?.toFixed(1)}
                       </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="p-3 bg-pink-500/5 border-t border-white/10 text-center">
             <button 
               onClick={handleSubmit}
               className="text-xs font-black uppercase tracking-widest text-pink-500 hover:text-pink-400 transition-colors"
             >
               View All Results
             </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default SearchBar;