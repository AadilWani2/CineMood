function SearchFilters({
  year,
  sortBy,
  onYearChange,
  onSortChange,
  onClear
}) {
  return (
    <div className="glass rounded-[2.5rem] border-2 border-white/10 p-8 flex flex-col md:flex-row gap-8 items-end shadow-2xl relative overflow-hidden group">
      {/* Subtle background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-pink-500/10 rounded-full blur-[60px] pointer-events-none" />

      <div className="flex-1 space-y-3 w-full">
        <label className="block font-black tracking-widest text-xs uppercase text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
          Release Year
        </label>
        <div className="relative">
          <input
            type="number"
            value={year}
            onChange={(e) => onYearChange(e.target.value)}
            placeholder="e.g. 2024"
            className="w-full px-6 py-4 rounded-2xl border-2 border-white/10 bg-white/5 dark:bg-black/20 focus:border-pink-500/50 outline-none transition-all duration-300 font-bold tracking-tight text-gray-900 dark:text-white placeholder:text-gray-400/50"
          />
          <span className="absolute right-6 top-1/2 -translate-y-1/2 opacity-30 text-xl">📅</span>
        </div>
      </div>

      <div className="flex-1 space-y-3 w-full">
        <label className="block font-black tracking-widest text-xs uppercase text-gray-500 dark:text-gray-400" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
          Sort Selection
        </label>
        <div className="relative">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full px-6 py-4 rounded-2xl border-2 border-white/10 bg-white/5 dark:bg-black/20 focus:border-pink-500/50 outline-none appearance-none transition-all duration-300 font-bold tracking-tight text-gray-900 dark:text-white"
          >
            <option value="popularity" className="bg-gray-900 text-white">Popularity</option>
            <option value="rating" className="bg-gray-900 text-white">Top Rated</option>
            <option value="title" className="bg-gray-900 text-white">Alphabetical</option>
            <option value="year" className="bg-gray-900 text-white">Latest First</option>
          </select>
          <span className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none opacity-30 text-xl">↕️</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="w-full md:w-auto px-10 py-4 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white rounded-2xl font-black tracking-widest text-xs uppercase border-2 border-red-500/20 hover:border-red-500 transition-all duration-300 active:scale-95 shadow-lg hover:shadow-red-500/20"
        style={{ fontFamily: 'Bebas Neue, sans-serif' }}
      >
        Reset Filters
      </button>
    </div>
  );
}

export default SearchFilters;