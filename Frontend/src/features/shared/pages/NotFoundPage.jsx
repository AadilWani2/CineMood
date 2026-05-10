import { Link, useRouteError } from "react-router-dom";

function NotFoundPage() {
  const error = useRouteError();

  const status =
    error?.status || 404;

  const message =
    error?.statusText ||
    error?.message ||
    "Page not found.";

  return (
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center space-y-6 max-w-xl">
        <h1 className="text-6xl font-bold">
          {status}
        </h1>

        <h2 className="text-3xl font-semibold">
          Oops! Something went wrong.
        </h2>

        <p className="text-gray-500 dark:text-gray-300">
          {message}
        </p>

        <Link
          to="/"
          className="inline-block px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-semibold transition"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;