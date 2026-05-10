import { Link } from "react-router-dom";

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

const FALLBACK_POSTER =
  "https://dummyimage.com/500x750/e5e7eb/6b7280&text=No+Image";

function MovieCard({ movie }) {
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : FALLBACK_POSTER;

  const releaseYear = movie.release_date
    ? movie.release_date.split("-")[0]
    : "N/A";

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group block relative bg-gray-900 rounded-[2rem] overflow-hidden shadow-sm hover:shadow-pink-500/20 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/5"
    >
      <div className="aspect-[2/3] overflow-hidden relative">
        <img
          src={posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Quick Rating Badge */}
        <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-black text-yellow-400 border border-white/10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
           ⭐ {movie.vote_average?.toFixed(1)}
        </div>
      </div>

      <div className="p-5 space-y-2 relative z-10">
        <h3 className="font-black text-lg line-clamp-1 group-hover:text-pink-500 transition-colors duration-300">
          {movie.title}
        </h3>

        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-gray-500 dark:text-gray-400">
          <span>{releaseYear}</span>
          <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded-md">
            {movie.original_language}
          </span>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/30 transition-all duration-500" />
    </Link>
  );
}

export default MovieCard;