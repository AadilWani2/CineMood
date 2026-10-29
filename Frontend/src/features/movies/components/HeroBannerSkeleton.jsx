function HeroBannerSkeleton() {
  return (
    <section className="relative h-[65vh] md:h-[85vh] rounded-[2rem] md:rounded-[3rem] overflow-hidden bg-gray-900/40 dark:bg-[#07070F] border border-white/5 animate-shimmer">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05050A] via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#05050A]/90 via-transparent to-transparent md:block hidden" />

      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-20 space-y-4 md:space-y-8">
        {/* Badge Pill Placeholder */}
        <div className="w-36 h-7 bg-pink-500/10 rounded-full border border-pink-500/20 animate-pulse flex items-center px-3 gap-2">
          <span className="w-1.5 h-1.5 bg-pink-500/40 rounded-full" />
          <div className="w-20 h-2 bg-pink-500/30 rounded-full" />
        </div>

        <div className="max-w-4xl space-y-4 md:space-y-6">
          {/* Title Placeholder */}
          <div className="space-y-3">
            <div className="w-3/4 max-w-xl h-10 md:h-16 bg-white/10 rounded-2xl animate-pulse" />
            <div className="w-1/2 max-w-md h-10 md:h-16 bg-white/10 rounded-2xl animate-pulse hidden md:block" />
          </div>

          {/* Meta Info Placeholder (Rating, Year, Genres) */}
          <div className="flex items-center gap-3 md:gap-4 pt-1">
            <div className="w-14 h-5 bg-yellow-400/10 rounded-lg animate-pulse" />
            <div className="w-12 h-5 bg-white/10 rounded-lg animate-pulse" />
            <div className="w-20 h-5 bg-white/10 rounded-lg animate-pulse hidden md:block" />
            <div className="w-20 h-5 bg-white/10 rounded-lg animate-pulse hidden md:block" />
          </div>

          {/* Overview text lines */}
          <div className="space-y-2 pt-2 max-w-2xl">
            <div className="w-full h-3.5 bg-white/5 rounded-full animate-pulse" />
            <div className="w-4/5 h-3.5 bg-white/5 rounded-full animate-pulse" />
            <div className="w-2/3 h-3.5 bg-white/5 rounded-full animate-pulse hidden md:block" />
          </div>

          {/* Action button & Carousel dots */}
          <div className="flex items-center gap-6 pt-4">
            <div className="w-36 h-12 md:h-14 bg-gradient-to-r from-pink-600/30 via-purple-600/30 to-indigo-600/30 rounded-2xl animate-pulse" />
            <div className="flex gap-2">
              <div className="w-8 md:w-10 h-1.5 rounded-full bg-pink-500/40 animate-pulse" />
              <div className="w-3 h-1.5 rounded-full bg-white/10" />
              <div className="w-3 h-1.5 rounded-full bg-white/10" />
              <div className="w-3 h-1.5 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBannerSkeleton;
