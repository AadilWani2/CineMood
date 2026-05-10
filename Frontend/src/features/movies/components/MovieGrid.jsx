import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
  if (!movies?.length) {
    return (
      <p className="text-gray-500">
        No movies found.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
        />
      ))}
    </div>
  );
}

export default MovieGrid;