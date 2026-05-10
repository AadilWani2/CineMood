import { useEffect, useState } from "react";
import ReviewForm from "./ReviewForm";
import ReviewList from "./ReviewList";
import {
  getReviews,
  saveReviews
} from "../services/reviewStorage";

function ReviewsSection({ movieId }) {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    setReviews(getReviews(movieId));
  }, [movieId]);

  const handleAddReview = (review) => {
    const updatedReviews = [review, ...reviews];
    setReviews(updatedReviews);
    saveReviews(movieId, updatedReviews);
  };

  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-bold">
        User Reviews
      </h2>

      <ReviewForm onSubmit={handleAddReview} />

      <ReviewList reviews={reviews} />
    </section>
  );
}

export default ReviewsSection;