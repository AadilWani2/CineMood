import { useState } from "react";

function ReviewForm({ onSubmit }) {
  const [author, setAuthor] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!author.trim() || !comment.trim()) {
      return;
    }

    onSubmit({
      id: Date.now(),
      author: author.trim(),
      rating,
      comment: comment.trim(),
      createdAt: new Date().toISOString()
    });

    setAuthor("");
    setRating(5);
    setComment("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white dark:bg-gray-800 p-6 rounded-xl shadow"
    >
      <h3 className="text-2xl font-bold">
        Write a Review
      </h3>

      <input
        type="text"
        placeholder="Your name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        className="w-full px-4 py-2 border rounded-lg text-black"
      />

      <select
        value={rating}
        onChange={(e) => setRating(Number(e.target.value))}
        className="w-full px-4 py-2 border rounded-lg text-black"
      >
        <option value={1}>1 Star</option>
        <option value={2}>2 Stars</option>
        <option value={3}>3 Stars</option>
        <option value={4}>4 Stars</option>
        <option value={5}>5 Stars</option>
      </select>

      <textarea
        placeholder="Write your review..."
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows="4"
        className="w-full px-4 py-2 border rounded-lg text-black"
      />

      <button
        type="submit"
        className="px-5 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
      >
        Submit Review
      </button>
    </form>
  );
}

export default ReviewForm;