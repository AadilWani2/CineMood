import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  addToWatchlist,
  removeFromWatchlist
} from "../watchlistSlice";

function WatchlistButton({ movie }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const items = useSelector(
    (state) => state.watchlist.items
  );

  const isInWatchlist = items.some(
    (item) => item.id === movie.id
  );

  const handleClick = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (isInWatchlist) {
      dispatch(removeFromWatchlist(movie.id));
    } else {
      dispatch(addToWatchlist(movie));
    }
  };

  return (
    <button
      onClick={handleClick}
      className="px-5 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
    >
      {isInWatchlist
        ? "Remove from Watchlist"
        : "Add to Watchlist"}
    </button>
  );
}

export default WatchlistButton;