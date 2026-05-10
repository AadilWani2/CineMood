import { createSlice } from "@reduxjs/toolkit";

const loadNotes = () => {
  const stored = localStorage.getItem("movieNotes");

  if (!stored) {
    return {};
  }

  try {
    return JSON.parse(stored);
  } catch {
    return {};
  }
};

const saveNotesToStorage = (notes) => {
  localStorage.setItem(
    "movieNotes",
    JSON.stringify(notes)
  );
};

const notesSlice = createSlice({
  name: "notes",
  initialState: {
    byMovieId: loadNotes()
  },
  reducers: {
    saveMovieNote: (state, action) => {
      const {
        movieId,
        movie,
        note
      } = action.payload;

      const trimmedNote = note.trim();

      if (!trimmedNote) {
        delete state.byMovieId[movieId];
      } else {
        state.byMovieId[movieId] = {
          movie,
          note: trimmedNote,
          updatedAt: new Date().toISOString()
        };
      }

      saveNotesToStorage(state.byMovieId);
    },

    deleteMovieNote: (state, action) => {
      delete state.byMovieId[action.payload];
      saveNotesToStorage(state.byMovieId);
    }
  }
});

export const {
  saveMovieNote,
  deleteMovieNote
} = notesSlice.actions;

export default notesSlice.reducer;