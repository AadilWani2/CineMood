import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchTrendingMovies,
  fetchUpcomingMovies,
  fetchTopRatedMovies,
  fetchBollywoodMovies,
  fetchHollywoodMovies
} from "../movieSlice";

import HeroBanner from "../components/HeroBanner";
import MovieGrid from "../components/MovieGrid";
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
    error
  } = useSelector((state) => state.movies);

  useEffect(() => {
    dispatch(fetchTrendingMovies());
    dispatch(fetchUpcomingMovies());
    dispatch(fetchTopRatedMovies());
    dispatch(fetchBollywoodMovies());
    dispatch(fetchHollywoodMovies());
  }, [dispatch]);

  return (
    <div className="space-y-24 pb-20 relative overflow-hidden">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[1000px] left-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />

      <HeroBanner movies={trending.slice(0, 8)} />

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

      {loading && (
        <div className="flex flex-col items-center justify-center py-20 space-y-4">
           <div className="w-12 h-12 border-4 border-pink-500 border-t-transparent rounded-full animate-spin" />
           <p className="text-lg font-bold animate-pulse">Syncing with the cinematic universe...</p>
        </div>
      )}

      {error && (
        <div className="p-8 bg-red-500/10 border border-red-500/20 rounded-[2rem] text-center">
           <p className="text-red-500 font-bold">{error}</p>
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-32">
          <section className="space-y-10">
            <div className="flex items-center justify-between px-4 sm:px-0">
               <h2 className="text-4xl font-black tracking-tight flex items-center gap-4">
                 🔥 <span className="neon-text">Trending</span> Now
               </h2>
               <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            <MovieGrid movies={trending} />
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between px-4 sm:px-0">
               <h2 className="text-4xl font-black tracking-tight">
                 🎬 <span className="text-indigo-500">Upcoming</span> Hits
               </h2>
               <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            <MovieGrid movies={upcoming} />
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between px-4 sm:px-0">
               <h2 className="text-4xl font-black tracking-tight text-yellow-500">
                 ⭐ Top Rated
               </h2>
               <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            <MovieGrid movies={topRated} />
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between px-4 sm:px-0">
               <h2 className="text-4xl font-black tracking-tight text-red-500">
                 🌶️ Bollywood
               </h2>
               <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            <MovieGrid movies={bollywood} />
          </section>

          <section className="space-y-10">
            <div className="flex items-center justify-between px-4 sm:px-0">
               <h2 className="text-4xl font-black tracking-tight text-blue-500">
                 🌎 Hollywood
               </h2>
               <div className="h-px flex-1 mx-8 bg-gray-200 dark:bg-gray-800 hidden md:block" />
            </div>
            <MovieGrid movies={hollywood} />
          </section>
        </div>
      )}
    </div>
  );
}

export default HomePage;