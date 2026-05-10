import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";
import { fetchMoodMovies } from "../moodSlice";
import MovieGrid from "../../movies/components/MovieGrid";

const moods = [
  { id: "happy", icon: "😊", color: "from-yellow-400 to-orange-500", label: "Happy" },
  { id: "sad", icon: "😢", color: "from-blue-400 to-indigo-600", label: "Emotional" },
  { id: "excited", icon: "🔥", color: "from-red-500 to-pink-600", label: "Excited" },
  { id: "romantic", icon: "💖", color: "from-pink-400 to-rose-500", label: "Romantic" },
  { id: "scary", icon: "👻", color: "from-purple-800 to-black", label: "Scary" },
  { id: "relaxing", icon: "🌿", color: "from-green-400 to-teal-500", label: "Relaxing" }
];

function MoodPage() {
  const { category } = useParams();
  const dispatch = useDispatch();

  const {
    movies,
    loading,
    error
  } = useSelector((state) => state.mood);

  useEffect(() => {
    if (category) {
      dispatch(fetchMoodMovies(category));
    }
  }, [dispatch, category]);

  if (!category) {
    return (
      <div className="space-y-12 py-10">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-black tracking-widest uppercase text-gray-900 dark:text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
            HOW ARE YOU <span className="text-pink-500">FEELING?</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 font-bold tracking-widest text-sm">
            SELECT A MOOD TO DISCOVER YOUR NEXT FAVORITE MOVIE
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
          {moods.map((item) => (
            <Link
              key={item.id}
              to={`/mood/${item.id}`}
              className={`group relative p-10 rounded-[2.5rem] overflow-hidden transition-all duration-500 hover:-translate-y-3 shadow-2xl bg-gradient-to-br ${item.color}`}
            >
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
              <div className="relative z-10 flex flex-col items-center space-y-4">
                <span className="text-6xl group-hover:scale-125 transition-transform duration-500">{item.icon}</span>
                <span className="text-3xl font-black tracking-widest text-white uppercase" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                  {item.label}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  const currentMood = moods.find(m => m.id === category);

  return (
    <div className="space-y-12 py-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/10 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{currentMood?.icon}</span>
            <h1 className="text-6xl font-black tracking-widest uppercase text-gray-900 dark:text-white" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
              {category} <span className="text-pink-500">Movies</span>
            </h1>
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-bold tracking-widest text-sm">
            DISCOVERING CINEMA TAILORED TO YOUR CURRENT VIBE
          </p>
        </div>
        <Link to="/mood" className="text-pink-500 font-bold hover:underline tracking-widest text-xs uppercase">
          ← Change Mood
        </Link>
      </header>

      {loading && (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-pink-500"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border-2 border-red-500/20 p-8 rounded-3xl text-center">
          <p className="text-red-500 font-bold tracking-widest">{error}</p>
        </div>
      )}

      {!loading && !error && movies.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 font-bold uppercase tracking-widest">No movies found for this mood.</p>
        </div>
      )}

      {!loading && !error && movies.length > 0 && (
        <MovieGrid movies={movies} />
      )}
    </div>
  );
}

export default MoodPage;