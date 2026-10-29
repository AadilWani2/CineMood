import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroBannerSkeleton from "./HeroBannerSkeleton";

const BACKDROP_BASE_URL =
  "https://image.tmdb.org/t/p/original";

const GENRE_MAP = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  10751: "Family",
  14: "Fantasy",
  36: "History",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Sci-Fi",
  10770: "TV Movie",
  53: "Thriller",
  10752: "War",
  37: "Western"
};

function HeroBanner({ movies = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!movies.length) {
      return;
    }

    setCurrentIndex(0);

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === movies.length - 1
          ? 0
          : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  if (!movies.length) {
    return <HeroBannerSkeleton />;
  }

  const movie = movies[currentIndex];

  const backgroundImage = movie.backdrop_path
    ? `${BACKDROP_BASE_URL}${movie.backdrop_path}`
    : null;

  const releaseYear = movie.release_date
    ? new Date(movie.release_date).getFullYear()
    : "N/A";

  const rating = movie.vote_average
    ? movie.vote_average.toFixed(1)
    : "N/A";

  const genres = (movie.genre_ids || [])
    .slice(0, 3)
    .map((genreId) => GENRE_MAP[genreId])
    .filter(Boolean);

  return (
    <section
      className="relative h-[65vh] md:h-[85vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl group animate-in zoom-in duration-1000"
      style={
        backgroundImage
          ? {
              backgroundImage: `url(${backgroundImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center"
            }
          : { backgroundColor: "#0A0A0F" }
      }
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05050A]/90 via-transparent to-transparent md:block hidden" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05050A]/60 via-transparent to-transparent md:hidden block" />

      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-20 space-y-4 md:space-y-8">
        <div className="flex items-center gap-2 px-3 py-1 bg-pink-500/20 backdrop-blur-md rounded-full w-fit border border-pink-500/30">
           <span className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-pulse" />
           <p className="text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-[0.3em] text-pink-500 font-black">
             Exclusive Preview
           </p>
        </div>

        <div className="max-w-4xl space-y-4 md:space-y-6">
          <h1 className="text-4xl md:text-8xl font-black leading-tight md:leading-none tracking-tighter text-white drop-shadow-2xl">
            {movie.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3 md:gap-6 text-sm md:text-base font-bold text-gray-200">
            <div className="flex items-center gap-1 text-yellow-400">
               <span>⭐</span>
               <span>{rating}</span>
            </div>
            <div className="w-1 h-1 bg-gray-500 rounded-full" />
            <span>{releaseYear}</span>
            <div className="hidden md:flex items-center gap-6">
               <div className="w-1 h-1 bg-gray-500 rounded-full" />
               <div className="flex gap-2">
                 {genres.slice(0, 2).map((genre) => (
                   <span
                     key={genre}
                     className="px-4 py-1 bg-white/10 backdrop-blur-lg rounded-xl border border-white/10 text-sm"
                   >
                     {genre}
                   </span>
                 ))}
               </div>
            </div>
          </div>

          <p className="text-base md:text-2xl text-gray-300 leading-relaxed max-w-2xl line-clamp-2 md:line-clamp-3 font-medium">
            {movie.overview || "Prepare for a cinematic masterpiece."}
          </p>

          <div className="flex flex-wrap gap-4 md:gap-6 items-center pt-2 md:pt-4">
            <Link
              to={`/movie/${movie.id}`}
              className="btn-vibrant px-6 py-3 md:px-8 md:py-4 text-sm md:text-base"
            >
              🚀 Experience
            </Link>

            <div className="flex items-center gap-2 md:gap-3">
              {movies.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`h-1 md:h-1.5 rounded-full transition-all duration-500 ${
                    index === currentIndex
                      ? "w-8 md:w-12 bg-pink-500"
                      : "w-2 md:w-4 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Glows - Smaller on mobile */}
      <div className="absolute -bottom-12 -right-12 md:-bottom-24 md:-right-24 w-48 md:w-96 h-48 md:h-96 bg-pink-500/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none" />
      <div className="absolute -top-12 -left-12 md:-top-24 md:-left-24 w-48 md:w-96 h-48 md:h-96 bg-blue-500/10 rounded-full blur-[60px] md:blur-[120px] pointer-events-none" />
    </section>
  );
}

export default HeroBanner;