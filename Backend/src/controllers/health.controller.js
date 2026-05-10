export const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    message: "MoodCinema Backend is running successfully",
    environment: process.env.NODE_ENV,
    timestamp: new Date().toISOString()
  });
};