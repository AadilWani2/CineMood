import { createBrowserRouter } from "react-router-dom";

import Layout from "../features/shared/components/Layout";
import NotFoundPage from "../features/shared/pages/NotFoundPage";

import HomePage from "../features/movies/pages/HomePage";
import MovieDetailsPage from "../features/movies/pages/MovieDetailsPage";
import SearchResultsPage from "../features/movies/pages/SearchResultsPage";

import MoodPage from "../features/mood/pages/MoodPage";
import WatchlistPage from "../features/watchlist/pages/WatchlistPage";
import RecentlyViewedPage from "../features/recent/pages/RecentlyViewedPage";
import NotesPage from "../features/notes/pages/NotesPage";
import ComparePage from "../features/compare/pages/ComparePage";
import QuizPage from "../features/quiz/pages/QuizPage";
import FavoritesPage from "../features/favorites/pages/FavoritesPage";
import LoginPage from "../features/auth/pages/LoginPage";
import SignupPage from "../features/auth/pages/SignupPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "login",
        element: <LoginPage />
      },
      {
        path: "signup",
        element: <SignupPage />
      },
      {
        path: "movie/:id",
        element: <MovieDetailsPage />
      },
      {
        path: "search",
        element: <SearchResultsPage />
      },
      {
        path: "mood",
        element: <MoodPage />
      },
      {
        path: "mood/:category",
        element: <MoodPage />
      },
      {
        path: "watchlist",
        element: <WatchlistPage />
      },
      {
        path: "recent",
        element: <RecentlyViewedPage />
      },
      {
        path: "notes",
        element: <NotesPage />
      },
      {
        path: "compare",
        element: <ComparePage />
      },
      {
        path: "quiz",
        element: <QuizPage />
      },
      {
        path: "favorites",
        element: <FavoritesPage />
      }
    ]
  }
]);

export default router;