function TaglineSection({ movie }) {
  const tagline = movie?.tagline || movie?.omdb?.Tagline;

  if (!tagline || !tagline.trim()) {
    return null;
  }

  return (
    <section className="relative py-8 px-4 sm:px-0">
      <div className="absolute top-0 left-0 text-9xl text-gray-200 dark:text-gray-800 font-serif opacity-50 -translate-y-4 -translate-x-2 select-none">
        “
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <blockquote className="space-y-4">
          <p className="text-3xl md:text-5xl font-serif italic font-medium leading-tight text-gray-800 dark:text-gray-100 tracking-tight">
            {tagline}
          </p>
          <div className="h-1 w-24 bg-red-600 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]" />
        </blockquote>
      </div>

      <div className="absolute bottom-0 right-0 text-9xl text-gray-200 dark:text-gray-800 font-serif opacity-50 translate-y-12 select-none">
        ”
      </div>
    </section>
  );
}

export default TaglineSection;