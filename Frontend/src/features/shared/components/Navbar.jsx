import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout, reset } from "../../auth/authSlice";
import SearchBar from "./SearchBar";
import ThemeToggle from "./ThemeToggle";

function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);

  const onLogout = () => {
    dispatch(logout());
    dispatch(reset());
    navigate("/");
  };

  return (
    <>
      {/* Top Header - Logo & Search */}
      <header className="glass sticky top-0 z-50 px-4 py-3 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <Link
            to="/"
            className="group flex items-center gap-2"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-pink-500 to-red-600 rounded-lg sm:rounded-xl flex items-center justify-center text-white text-xl sm:text-2xl shadow-lg shadow-pink-500/30 group-hover:rotate-12 transition-transform duration-500">
               🎬
            </div>
            <span className="text-xl sm:text-3xl font-black tracking-tighter text-gray-900 dark:text-white group-hover:text-pink-500 transition-colors">
              CineMood<span className="text-pink-500">AI</span>
            </span>
          </Link>

          <div className="flex-1 max-w-md hidden md:block">
            <SearchBar />
          </div>

          <div className="flex items-center gap-4">
             <div className="md:hidden">
                <ThemeToggle />
             </div>
             <div className="hidden md:flex items-center gap-6 font-bold">
                <Link to="/mood" className="hover:text-pink-500 transition-colors">Moods</Link>
                <Link to="/watchlist" className="hover:text-pink-500 transition-colors">Watchlist</Link>
                <Link to="/favorites" className="hover:text-pink-500 transition-colors">Favorites</Link>
                
                {user ? (
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                       <img src={user.avatar} alt={user.name} className="w-6 h-6 rounded-full" />
                       <span className="text-sm dark:text-white">{user.name.split(' ')[0]}</span>
                    </div>
                    <button 
                      onClick={onLogout}
                      className="text-sm text-pink-500 hover:text-pink-400 font-black uppercase tracking-widest"
                    >
                      Logout
                    </button>
                  </div>
                ) : (
                  <Link to="/login" className="btn-vibrant px-6 py-2">Sign In</Link>
                )}

                <ThemeToggle />
             </div>
          </div>
        </div>

        {/* Mobile Search - Only visible on small screens */}
        <div className="mt-3 md:hidden">
           <SearchBar />
        </div>
      </header>

      {/* Mobile Bottom Navigation - Only visible on small screens */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden glass border-t border-white/10 px-6 py-3 flex items-center justify-between safe-area-inset-bottom">
         <Link to="/" className="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400">
            <span className="text-xl">🏠</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
         </Link>
         <Link to="/mood" className="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400">
            <span className="text-xl">🌈</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Moods</span>
         </Link>
         <Link to="/watchlist" className="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400">
            <span className="text-xl">🔖</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Saved</span>
         </Link>
         <Link to="/favorites" className="flex flex-col items-center gap-1 text-gray-500 dark:text-gray-400">
            <span className="text-xl">💖</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Liked</span>
         </Link>
         <Link to="/quiz" className="flex flex-col items-center gap-1 text-pink-500">
            <span className="text-xl">🧠</span>
            <span className="text-[10px] font-bold uppercase tracking-widest">Quiz</span>
         </Link>
      </nav>
      
      {/* Spacer for bottom nav on mobile */}
      <div className="h-20 md:hidden" />
    </>
  );
}

export default Navbar;