function Pagination({
  page,
  totalPages,
  onPageChange
}) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-4 pt-8">
      <button
        type="button"
        onClick={() =>
          onPageChange(page - 1)
        }
        disabled={page === 1}
        className="px-5 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
      >
        Previous
      </button>

      <span className="font-semibold">
        Page {page} of {totalPages}
      </span>

      <button
        type="button"
        onClick={() =>
          onPageChange(page + 1)
        }
        disabled={page === totalPages}
        className="px-5 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
}

export default Pagination;