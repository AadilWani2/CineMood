import { useEffect, useState } from "react";
import {
  useDispatch,
  useSelector
} from "react-redux";

import {
  saveMovieNote,
  deleteMovieNote
} from "../notesSlice";

function MovieNotes({ movie }) {
  const dispatch = useDispatch();

  const savedEntry = useSelector(
    (state) =>
      state.notes.byMovieId[movie.id]
  );

  const [note, setNote] = useState(
    savedEntry?.note || ""
  );

  useEffect(() => {
    setNote(savedEntry?.note || "");
  }, [savedEntry]);

  const handleSave = () => {
    dispatch(
      saveMovieNote({
        movieId: movie.id,
        movie,
        note
      })
    );
  };

  const handleDelete = () => {
    dispatch(deleteMovieNote(movie.id));
    setNote("");
  };

  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 space-y-4">
      <h2 className="text-2xl font-bold">
        Personal Notes
      </h2>

      <textarea
        value={note}
        onChange={(e) =>
          setNote(e.target.value)
        }
        rows={6}
        placeholder="Write your thoughts about this movie..."
        className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-transparent resize-none"
      />

      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition"
        >
          Save Note
        </button>

        {savedEntry && (
          <button
            type="button"
            onClick={handleDelete}
            className="px-6 py-3 bg-gray-200 dark:bg-gray-700 rounded-xl font-semibold transition"
          >
            Delete Note
          </button>
        )}
      </div>
    </section>
  );
}

export default MovieNotes;