import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromWatchlist } from "../watchlistSlice";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function WatchlistPage() {
  const dispatch = useDispatch();

  const items = useSelector(
    (state) => state.watchlist.items
  );

  const handleRemove = (movieId) => {
    dispatch(removeFromWatchlist(movieId));
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-5xl mb-4">
          🎬
        </div>
        <h1 className="text-5xl font-black tracking-widest uppercase text-gray-900 dark:text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
          Your Watchlist is <span className="text-pink-500">Empty</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-bold max-w-md">
          START ADDING SOME BLOCKBUSTERS TO YOUR PERSONAL COLLECTION TO SEE THEM HERE.
        </p>
        <Link to="/" className="btn-vibrant px-10 py-4 font-bold tracking-widest text-sm uppercase rounded-full">
          Browse Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-10 py-6">
      <div className="space-y-2">
        <h1 className="text-5xl font-black tracking-widest uppercase text-gray-900 dark:text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
          My <span className="text-pink-500">Watchlist</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 font-bold tracking-tight">
          YOUR PERSONAL CINEMATIC COLLECTION
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
        {items.map((movie) => {
          const posterUrl = movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : "https://via.placeholder.com/500x750?text=No+Image";

          return (
            <div
              key={movie.id}
              className="group relative glass rounded-[2rem] overflow-hidden border-2 border-white/10 hover:border-pink-500/50 transition-all duration-500 shadow-2xl hover:-translate-y-2"
            >
              <Link to={`/movie/${movie.id}`} className="block relative aspect-[2/3] overflow-hidden">
                <img
                  src={posterUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </Link>

              <div className="p-6 space-y-4">
                <Link
                  to={`/movie/${movie.id}`}
                  className="font-black text-xl tracking-wide line-clamp-1 block text-gray-900 dark:text-white group-hover:text-pink-500 transition-colors uppercase"
                  style={{ fontFamily: 'Bebas Neue, sans-serif' }}
                >
                  {movie.title}
                </Link>

                <button
                  onClick={() => handleRemove(movie.id)}
                  className="w-full py-3 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-xl font-bold tracking-widest text-xs uppercase border-2 border-red-500/20 hover:border-red-500 transition-all duration-300"
                >
                  Remove From List
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default WatchlistPage;