import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";
import { env } from "./src/config/env.js";
import { warmupCache } from "./src/services/tmdb.service.js";

const startServer = async () => {
  await connectDB();

  app.listen(env.PORT, () => {
    console.log(
      `Server running in ${env.NODE_ENV} mode on port ${env.PORT}`
    );
    // Warm up the movie cache in memory so first user request is instant
    warmupCache();
  });
};

startServer();