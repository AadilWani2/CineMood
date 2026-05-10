import { createBrowserRouter } from "react-router-dom";

import Layout from "../features/shared/components/Layout";

import HomePage from "../features/movies/pages/HomePage";
import SearchPage from "../features/movies/pages/SearchPage";
import MovieDetailsPage from "../features/movies/pages/MovieDetailsPage";
import MoodPage from "../features/mood/pages/MoodPage";
import WatchlistPage from "../features/watchlist/pages/WatchlistPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: "search",
        element: <SearchPage />
      },
      {
        path: "movie/:id",
        element: <MovieDetailsPage />
      },
      {
        path: "mood",
        element: <MoodPage />
      },
      {
        path: "mood/:mood",
        element: <MoodPage />
      },
      {
        path: "watchlist",
        element: <WatchlistPage />
      }
    ]
  }
]);