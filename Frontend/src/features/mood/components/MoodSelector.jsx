import { Link } from "react-router-dom";
import { MOODS } from "../../../constants/moods";

function MoodSelector() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 md:px-0">
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 py-6">
        {MOODS.map((mood) => (
          <Link
            key={mood.slug}
            to={`/mood/${mood.slug}`}
            className="group relative px-2 md:px-4 py-4 md:py-6 rounded-2xl md:rounded-[2rem] overflow-hidden transition-all duration-500 hover:-translate-y-2 active:scale-95 shadow-lg border border-white/5 hover:border-pink-500/30"
          >
            {/* Glass Background */}
            <div className="absolute inset-0 bg-white/5 dark:bg-white/5 backdrop-blur-md group-hover:bg-gradient-to-br group-hover:from-pink-600/80 group-hover:to-purple-600/80 transition-all duration-700" />
            
            {/* Content Layer */}
            <div className="relative z-10 flex flex-col items-center gap-1 md:gap-2">
               <span className="text-xl md:text-3xl group-hover:scale-110 transition-transform duration-500">{mood.icon || "🎬"}</span>
               <span className="font-black uppercase tracking-tighter md:tracking-widest text-[10px] md:text-xs text-gray-900 dark:text-gray-100 group-hover:text-white transition-colors duration-300 text-center" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                 {mood.name}
               </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default MoodSelector;