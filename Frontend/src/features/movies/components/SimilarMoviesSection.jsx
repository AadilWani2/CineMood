import MovieGrid from "./MovieGrid";

function SimilarMoviesSection({ movies }) {
  if (!movies?.length) return null;

  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">
        More Like This
      </h2>

      <MovieGrid movies={movies} />
    </section>
  );
}

export default SimilarMoviesSection;