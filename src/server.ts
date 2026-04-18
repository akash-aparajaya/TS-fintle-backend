// Entry point of the application: connects to DB and starts the server safely

import "dotenv/config";
import app from "./app";
import connectDB from "./config/db";
import logger from "./utils/logger";

const PORT = process.env.PORT || 4000;

// Function to initialize and start the server
const startServer = async () => {
  try {
    // Step 1: Establish database connection before starting server
    await connectDB();

    // Step 2: Start the Express server on the specified PORT
    app.listen(Number(PORT), "0.0.0.0", () => {
      logger.info(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (error: unknown) {
    // Step 3: Handle any errors during startup (DB or server issues)

    if (error instanceof Error) {
      // Log detailed error message if it's a known Error object
      logger.error(`❌ Server failed to start: ${error.message}`);
    } else {
      // Fallback for unknown error types
      logger.error("❌ Server failed to start");
    }

    // Step 4: Exit process with failure code (important for production & monitoring tools)
    process.exit(1);
  }
};

// Invoke the server start function
startServer();