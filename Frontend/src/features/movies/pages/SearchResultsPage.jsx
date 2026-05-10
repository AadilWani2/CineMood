import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

import { searchMovies, fetchActorMovies } from "../movieSlice";
import MovieGrid from "../components/MovieGrid";
import Pagination from "../components/Pagination";
import SearchFilters from "../components/SearchFilters";

function SearchResultsPage() {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") || "";
  const page = Number(searchParams.get("page") || 1);

  const {
    searchResults,
    searchPeople,
    actorMovies,
    totalPages,
    loading,
    error
  } = useSelector((state) => state.movies);

  const [selectedActor, setSelectedActor] = useState(null);
  const [year, setYear] = useState("");
  const [sortBy, setSortBy] = useState("popularity");

  useEffect(() => {
    if (query.trim()) {
      dispatch(searchMovies({ query, page }));
      setSelectedActor(null); // Reset when query changes
    }
  }, [dispatch, query, page]);

  const handleActorClick = (actor) => {
    setSelectedActor(actor);
    dispatch(fetchActorMovies(actor.id));
  };

  const moviesToDisplay = useMemo(() => {
    let movies = selectedActor ? [...actorMovies] : [...searchResults];

    // Filter by year
    if (year.trim()) {
      movies = movies.filter(
        (movie) => movie.release_date && movie.release_date.startsWith(year)
      );
    }

    // Sort
    switch (sortBy) {
      case "rating":
        movies.sort((a, b) => (b.vote_average || 0) - (a.vote_average || 0));
        break;
      case "title":
        movies.sort((a, b) => (a.title || "").localeCompare(b.title || ""));
        break;
      case "year":
        movies.sort((a, b) => Number((b.release_date || "0").slice(0, 4)) - Number((a.release_date || "0").slice(0, 4)));
        break;
      case "popularity":
      default:
        movies.sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }

    return movies;
  }, [searchResults, actorMovies, selectedActor, year, sortBy]);

  const handlePageChange = (newPage) => {
    setSearchParams({ q: query, page: String(newPage) });
  };

  const handleClearFilters = () => {
    setYear("");
    setSortBy("popularity");
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            {selectedActor ? `${selectedActor.name}'s Films` : 'Discovery Results'}
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest text-xs">
            {selectedActor ? `Browsing filmography` : `Found for "${query}"`}
          </p>
        </div>

        {selectedActor && (
          <button 
            onClick={() => setSelectedActor(null)}
            className="px-6 py-3 glass rounded-xl text-xs font-black uppercase tracking-widest hover:bg-pink-500 hover:text-white transition-all"
            style={{ fontFamily: 'Bebas Neue, sans-serif' }}
          >
            ← Back to All Results
          </button>
        )}
      </header>

      {/* People Section (Only show if no actor is selected) */}
      {!selectedActor && searchPeople.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-xl font-black uppercase tracking-widest text-pink-500" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            Actors Found
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {searchPeople.map((person) => (
              <button
                key={person.id}
                onClick={() => handleActorClick(person)}
                className="group relative aspect-[3/4] rounded-[2rem] overflow-hidden border-2 border-white/5 hover:border-pink-500 transition-all duration-500 shadow-2xl"
              >
                <img
                  src={person.profile_path ? `https://image.tmdb.org/t/p/w342${person.profile_path}` : "https://i.pravatar.cc/300?u=actor"}
                  alt={person.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-center">
                  <p className="text-white font-black uppercase tracking-tighter text-lg leading-tight" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                    {person.name}
                  </p>
                  <p className="text-pink-500 text-[10px] font-bold uppercase tracking-[0.2em] mt-1 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                    View Filmography
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Movies Section */}
      <section className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-white/10 pt-10">
          <h2 className="text-xl font-black uppercase tracking-widest text-gray-500" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            {selectedActor ? "Complete Filmography" : "Matching Movies"}
          </h2>
          <SearchFilters
            year={year}
            sortBy={sortBy}
            onYearChange={setYear}
            onSortChange={setSortBy}
            onClear={handleClearFilters}
          />
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
             <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
             <p className="text-xs font-black uppercase tracking-widest text-gray-500">Searching the archives...</p>
          </div>
        ) : error ? (
          <div className="p-10 glass rounded-[2rem] text-center border-2 border-red-500/20">
            <p className="text-red-500 font-bold">{error}</p>
          </div>
        ) : moviesToDisplay.length === 0 ? (
          <div className="p-20 glass rounded-[3rem] text-center">
            <p className="text-2xl font-black text-gray-500 uppercase tracking-widest" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>No movies found.</p>
          </div>
        ) : (
          <div className="space-y-12">
            <MovieGrid movies={moviesToDisplay} />
            
            {!selectedActor && (
              <Pagination
                page={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default SearchResultsPage;