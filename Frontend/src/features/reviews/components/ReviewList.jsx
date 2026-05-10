function ReviewList({ reviews }) {
  if (!reviews.length) {
    return (
      <p className="text-gray-500">
        No reviews yet.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow"
        >
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-bold">
              {review.author}
            </h4>

            <span>
              {"⭐".repeat(review.rating)}
            </span>
          </div>

          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  );
}

export default ReviewList;