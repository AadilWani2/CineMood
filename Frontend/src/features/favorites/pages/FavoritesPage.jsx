import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { removeFromFavorites } from "../favoriteSlice";

const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

function FavoritesPage() {
  const dispatch = useDispatch();
  const favoriteMovies = useSelector(
    (state) => state.favorites.movies
  );

  const handleRemove = (movieId) => {
    dispatch(removeFromFavorites(movieId));
  };

  return (
    <div className="space-y-12 pb-20">
      <header className="relative py-16 px-8 rounded-[3rem] bg-gradient-to-br from-pink-600 to-red-600 text-white overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-12 text-9xl opacity-10 select-none">💖</div>
        <div className="relative z-10 space-y-4 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight">
            My Favorites
          </h1>
          <p className="text-xl text-pink-100 font-medium leading-relaxed">
            Your personal cinematic vault. The movies that moved you, inspired you, and stayed with you.
          </p>
        </div>
      </header>

      {favoriteMovies.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-6 bg-gray-50 dark:bg-gray-800/50 rounded-[3rem] border-2 border-dashed border-gray-200 dark:border-gray-700">
           <div className="text-8xl">🎬</div>
           <div className="space-y-2">
              <h2 className="text-2xl font-bold">Your vault is empty</h2>
              <p className="text-gray-500 dark:text-gray-400 max-w-md">
                Start building your collection by hearting movies that you love. They'll all show up here for quick access.
              </p>
           </div>
           <Link 
             to="/" 
             className="px-8 py-4 bg-pink-600 hover:bg-pink-700 text-white font-bold rounded-2xl transition-all shadow-lg shadow-pink-600/20"
           >
             Explore Movies
           </Link>
        </div>
      ) : (
        <section className="space-y-8">
          <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold flex items-center gap-2">
               Saved Movies <span className="text-gray-400 font-normal">({favoriteMovies.length})</span>
             </h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {favoriteMovies.map((movie) => (
              <div 
                key={movie.id} 
                className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <Link to={`/movie/${movie.id}`}>
                  <div className="aspect-[2/3] overflow-hidden">
                    <img
                      src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : "https://dummyimage.com/500x750/e5e7eb/6b7280&text=No+Image"}
                      alt={movie.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                  </div>
                </Link>

                <button
                  onClick={() => handleRemove(movie.id)}
                  className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur text-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-lg hover:bg-red-500 hover:text-white"
                  title="Remove from Favorites"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>

                <div className="p-4 space-y-1">
                  <Link to={`/movie/${movie.id}`}>
                    <h3 className="font-bold text-lg line-clamp-1 group-hover:text-pink-600 transition-colors">
                      {movie.title}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                    <span>{movie.release_date?.split("-")[0]}</span>
                    <span>⭐ {movie.vote_average?.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default FavoritesPage;