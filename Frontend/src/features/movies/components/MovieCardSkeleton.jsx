function MovieCardSkeleton() {
  return (
    <div className="relative bg-gray-900/60 dark:bg-gray-900/40 rounded-[2rem] overflow-hidden border border-white/5 animate-shimmer shadow-sm">
      {/* Poster Aspect Ratio */}
      <div className="aspect-[2/3] w-full bg-white/5 relative overflow-hidden flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-white/5 animate-pulse flex items-center justify-center text-white/20 text-xl font-black">
          🎬
        </div>
      </div>

      {/* Card Info Details */}
      <div className="p-5 space-y-3">
        {/* Title bar */}
        <div className="h-5 w-4/5 bg-white/10 rounded-md animate-pulse" />

        {/* Year and tag */}
        <div className="flex items-center justify-between pt-1">
          <div className="h-3 w-12 bg-white/5 rounded-md animate-pulse" />
          <div className="h-4 w-8 bg-white/10 rounded-md animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default MovieCardSkeleton;
