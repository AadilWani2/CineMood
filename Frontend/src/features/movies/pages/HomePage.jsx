import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchHomeFeed } from "../movieSlice";

import HeroBanner from "../components/HeroBanner";
import MovieGrid from "../components/MovieGrid";
import MovieGridSkeleton from "../components/MovieGridSkeleton";
import MoodSelector from "../../mood/components/MoodSelector";

function HomePage() {
  const dispatch = useDispatch();

  const {
    trending,
    upcoming,
    topRated,
    bollywood,
    hollywood,
    loading,
    error,
    isBackgroundSyncing
  } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchHomeFeed());
  }, [dispatch]);

  const hasAnyMovies = trending.length > 0 || upcoming.length > 0;

  return (
    <div className="space-y-24 pb-20 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[1000px] left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Banner (instantly shows cached movie or elegant skeleton) */}
      <HeroBanner movies={trending.slice(0, 8)} />

      {/* Mood Selector Section */}
      <section className="space-y-10 relative z-10 px-4 sm:px-0">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl md:text-7xl font-black tracking-tighter leading-none">
            What's Your <span className="text-pink-500">Mood</span> Today?
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-2xl font-medium">
            Let our AI scan thousands of cinematic masterpieces to find the perfect match for your current vibe.
          </p>
        </div>
        <MoodSelector />
      </section>

      {/* Subtle Non-Intrusive Background Sync Indicator */}
      {isBackgroundSyncing && (
        <div className="flex items-center justify-center gap-2 py-1">
          <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping" />
          <span className="text-xs font-semibold text-pink-500/80 uppercase tracking-widest">
            Syncing universe...
          </span>
        </div>
      )}

      {/* Critical Error (Only shown if zero cached movies exist) */}
      {error && !hasAnyMovies && (
        <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-[2rem] text-center max-w-md mx-auto space-y-4">
          <p className="text-red-500 font-bold">{error}</p>
          <button
            onClick={() => dispatch(fetchHomeFeed())}
            className="px-6 py-2.5 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-xl transition duration-300 shadow-lg shadow-pink-500/20"
          >
            Retry
          </button>
        </div>
      )}

      {/* Movie Grids: Render immediately if cached, or show sleek shimmering skeletons */}
      {(!error || hasAnyMovies) && (
        <div className="space-y-24 md:space-y-32">
          {/* Trending Now */}
          <section className="space-y-8">
            <div className="flex items-center justify-between px-4 sm:px-0">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3">
                🔥 <span className="neon-text">Trending</span> Now
              </h2>
              <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            {trending.length > 0 ? (
              <MovieGrid movies={trending} />
            ) : (
              <MovieGridSkeleton />
            )}
          </section>

          {/* Upcoming Hits */}
          <section className="space-y-8">
            <div className="flex items-center justify-between px-4 sm:px-0">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3">
                🎬 <span className="text-indigo-500">Upcoming</span> Hits
              </h2>
              <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            {upcoming.length > 0 ? (
              <MovieGrid movies={upcoming} />
            ) : (
              <MovieGridSkeleton />
            )}
          </section>

          {/* Top Rated */}
          <section className="space-y-8">
            <div className="flex items-center justify-between px-4 sm:px-0">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3 text-yellow-500">
                ⭐ Top Rated
              </h2>
              <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            {topRated.length > 0 ? (
              <MovieGrid movies={topRated} />
            ) : (
              <MovieGridSkeleton />
            )}
          </section>

          {/* Bollywood */}
          <section className="space-y-8">
            <div className="flex items-center justify-between px-4 sm:px-0">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3 text-red-500">
                🌶️ Bollywood
              </h2>
              <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            {bollywood.length > 0 ? (
              <MovieGrid movies={bollywood} />
            ) : (
              <MovieGridSkeleton />
            )}
          </section>

          {/* Hollywood */}
          <section className="space-y-8">
            <div className="flex items-center justify-between px-4 sm:px-0">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight flex items-center gap-3 text-blue-500">
                🌎 Hollywood
              </h2>
              <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            {hollywood.length > 0 ? (
              <MovieGrid movies={hollywood} />
            ) : (
              <MovieGridSkeleton />
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default HomePage;