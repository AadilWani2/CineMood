import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToFavorites, removeFromFavorites } from "../favoriteSlice";

function FavoriteButton({ movie }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const isFavorite = useSelector((state) =>
    state.favorites.movies.some((m) => m.id === movie.id)
  );

  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate("/login");
      return;
    }
    
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id));
    } else {
      dispatch(addToFavorites(movie));
    }
  };

  return (
    <button
      onClick={toggleFavorite}
      className={`p-3 rounded-full border-2 transition-all duration-300 flex items-center justify-center gap-2 ${
        isFavorite
          ? "bg-pink-50 border-pink-200 text-pink-600 dark:bg-pink-900/20 dark:border-pink-800"
          : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 hover:border-pink-300 hover:text-pink-400"
      }`}
      title={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className={`w-6 h-6 ${isFavorite ? "fill-current" : "fill-none"}`}
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
      <span className="text-sm font-bold uppercase tracking-wider">
        {isFavorite ? "Favorited" : "Favorite"}
      </span>
    </button>
  );
}

export default FavoriteButton;