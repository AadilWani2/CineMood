export const getReviews = (movieId) => {
  const stored = localStorage.getItem(`reviews_${movieId}`);
  return stored ? JSON.parse(stored) : [];
};

export const saveReviews = (movieId, reviews) => {
  localStorage.setItem(
    `reviews_${movieId}`,
    JSON.stringify(reviews)
  );
};