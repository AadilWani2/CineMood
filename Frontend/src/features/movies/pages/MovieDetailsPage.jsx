import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { fetchMovieDetails } from "../movieSlice";
import { addRecentlyViewed } from "../../recent/recentSlice";

import WatchlistButton from "../../watchlist/components/WatchlistButton";
import FavoriteButton from "../../favorites/components/FavoriteButton";
import MovieNotes from "../../notes/components/MovieNotes";
import ReviewsSection from "../../reviews/components/ReviewsSection";

import AwardsSection from "../components/AwardsSection";
import RecommendationInsightSection from "../components/RecommendationInsightSection";
import CastSection from "../components/CastSection";
import FinancialSection from "../components/FinancialSection";
import ProductionCompaniesSection from "../components/ProductionCompaniesSection";
import TaglineSection from "../components/TaglineSection";
import TrailerSection from "../components/TrailerSection";
import SimilarMoviesSection from "../components/SimilarMoviesSection";
import WatchProvidersSection from "../components/WatchProvidersSection";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
const FALLBACK_POSTER = "https://dummyimage.com/500x750/e5e7eb/6b7280&text=No+Image";

function MovieDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    selectedMovie,
    trailer,
    similarMovies,
    loading,
    error
  } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchMovieDetails(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (selectedMovie) {
      dispatch(addRecentlyViewed(selectedMovie));
    }
  }, [dispatch, selectedMovie]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <div className="w-12 h-12 border-4 border-red-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-lg font-medium text-gray-500">Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-3xl text-center">
        <p className="text-red-500 font-bold text-xl">{error}</p>
      </div>
    );
  }

  if (!selectedMovie) {
    return <p className="text-lg text-center mt-20">Movie not found.</p>;
  }

  const posterUrl = selectedMovie.poster_path
    ? `${IMAGE_BASE_URL}${selectedMovie.poster_path}`
    : FALLBACK_POSTER;

  const imdbRating = selectedMovie.externalRatings?.find(
    (r) => r.Source === "Internet Movie Database"
  );

  const rottenRating = selectedMovie.externalRatings?.find(
    (r) => r.Source === "Rotten Tomatoes"
  );

  const genres = selectedMovie.genres?.length
    ? selectedMovie.genres.map((g) => g.name).join(", ")
    : "N/A";

  const runtime = selectedMovie.runtime
    ? `${selectedMovie.runtime} minutes`
    : selectedMovie.omdb?.Runtime || "N/A";

  return (
    <div className="space-y-16 pb-24 animate-in fade-in duration-700">
      {/* Hero Header */}
      <section className="grid md:grid-cols-3 gap-12 items-start">
        <div className="relative group">
          <img
            src={posterUrl}
            alt={selectedMovie.title}
            className="w-full rounded-[2rem] shadow-2xl transition-all duration-700 group-hover:scale-[1.01] group-hover:shadow-red-500/10"
          />
          <div className="flex flex-wrap gap-4 pt-4">
            <WatchlistButton movie={selectedMovie} />
            <FavoriteButton movie={selectedMovie} />
          </div>
        </div>

        <div className="md:col-span-2 space-y-8">
          <div className="space-y-4">
            <h1 className="text-6xl md:text-7xl font-black tracking-tight leading-tight">
              {selectedMovie.title}
            </h1>

            <div className="flex flex-wrap gap-6 text-xl font-medium text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-2">📅 {selectedMovie.release_date || "N/A"}</span>
              <span className="flex items-center gap-2">🕒 {runtime}</span>
              <span className="flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm">
                {selectedMovie.status}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            <div className="px-5 py-3 bg-yellow-400/10 text-yellow-600 dark:text-yellow-400 rounded-2xl border border-yellow-400/20 font-black flex items-center gap-2 text-lg">
              ⭐ {selectedMovie.vote_average?.toFixed(1) || "N/A"}
            </div>
            {imdbRating && (
              <div className="px-5 py-3 bg-blue-400/10 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-400/20 font-black flex items-center gap-2 text-lg">
                🎬 IMDb {imdbRating.Value}
              </div>
            )}
            {rottenRating && (
              <div className="px-5 py-3 bg-red-400/10 text-red-600 dark:text-red-400 rounded-2xl border border-red-400/20 font-black flex items-center gap-2 text-lg">
                🍅 {rottenRating.Value}
              </div>
            )}
          </div>

          <div className="p-8 bg-white dark:bg-gray-800/40 rounded-[2rem] border border-gray-100 dark:border-gray-700/50 shadow-sm">
             <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
             <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300">
               {selectedMovie.overview || "No synopsis available for this title."}
             </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 p-2">
             <div>
               <p className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-1">Genres</p>
               <p className="font-medium text-lg">{genres}</p>
             </div>
             <div>
               <p className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-1">Language</p>
               <p className="font-medium text-lg">{selectedMovie.original_language?.toUpperCase()}</p>
             </div>
             <div>
               <p className="text-sm font-bold uppercase text-gray-400 tracking-widest mb-1">Popularity</p>
               <p className="font-medium text-lg">🔥 {selectedMovie.popularity?.toFixed(0)}</p>
             </div>
          </div>
        </div>
      </section>
      
      <TaglineSection movie={selectedMovie} />

      {trailer && (
        <section className="animate-in slide-in-from-bottom-10 duration-1000">
           <TrailerSection trailer={trailer} />
        </section>
      )}

      {/* Dynamic Content Layers */}
      <div className="space-y-20">
        <AwardsSection awards={selectedMovie.awards || selectedMovie.omdb?.Awards} />
        
        <RecommendationInsightSection movie={selectedMovie} />
        
        <FinancialSection movie={selectedMovie} />

        <ProductionCompaniesSection companies={selectedMovie.production_companies || []} />

        <WatchProvidersSection providers={selectedMovie.watchProviders || []} />

        <CastSection 
          cast={selectedMovie.credits?.cast || []} 
          crew={selectedMovie.credits?.crew || []} 
        />

        <div className="space-y-16">
          <MovieNotes movie={selectedMovie} />
        </div>

        <ReviewsSection movieId={selectedMovie.id} />

        <SimilarMoviesSection movies={similarMovies} />
      </div>
    </div>
  );
}

export default MovieDetailsPage;