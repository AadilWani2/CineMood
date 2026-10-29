import MovieCardSkeleton from "./MovieCardSkeleton";

function MovieGridSkeleton({ count = 5 }) {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
      {items.map((index) => (
        <MovieCardSkeleton key={index} />
      ))}
    </div>
  );
}

export default MovieGridSkeleton;
