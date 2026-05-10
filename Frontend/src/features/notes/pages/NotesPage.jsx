import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const IMAGE_BASE_URL =
  "https://image.tmdb.org/t/p/w500";

const FALLBACK_POSTER =
  "https://dummyimage.com/500x750/e5e7eb/6b7280&text=No+Image";

function NotesPage() {
  const notesMap = useSelector(
    (state) => state.notes.byMovieId
  );

  const notes = Object.entries(notesMap)
    .map(([movieId, entry]) => ({
      movieId,
      ...entry
    }))
    .sort(
      (a, b) =>
        new Date(b.updatedAt) -
        new Date(a.updatedAt)
    );

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold">
          My Notes
        </h1>

        <p className="text-gray-500 dark:text-gray-300">
          Your personal notes and thoughts.
        </p>
      </header>

      {notes.length === 0 ? (
        <p>No notes saved yet.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {notes.map((entry) => {
            const posterUrl =
              entry.movie.poster_path
                ? `${IMAGE_BASE_URL}${entry.movie.poster_path}`
                : FALLBACK_POSTER;

            return (
              <Link
                key={entry.movieId}
                to={`/movie/${entry.movie.id}`}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow overflow-hidden hover:shadow-xl transition"
              >
                <img
                  src={posterUrl}
                  alt={entry.movie.title}
                  className="w-full aspect-[2/3] object-cover"
                />

                <div className="p-4 space-y-2">
                  <h2 className="text-xl font-bold line-clamp-2">
                    {entry.movie.title}
                  </h2>

                  <p className="text-sm text-gray-500 dark:text-gray-300 line-clamp-5">
                    {entry.note}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default NotesPage;