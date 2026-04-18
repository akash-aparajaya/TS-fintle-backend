// Database configuration and connection handler using Prisma ORM

import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import logger from "../utils/logger";

// Create PostgreSQL adapter using connection string from environment variables
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!, // Ensure this is defined in .env
});

// Initialize Prisma Client with the custom adapter
const prisma = new PrismaClient({ adapter });

// Function to establish database connection
const connectDB = async (): Promise<void> => {
  try {
    // Attempt to connect to the database
    await prisma.$connect();

    // Log success message with database name
    logger.info(
      `🗄️  Database connected successfully | DB: ${process.env.DB_NAME}`,
    );

    // Log additional DB details for debugging (use carefully in production)
    logger.verbose(
      `🗄️  DB host: ${process.env.DB_HOST}, DB Port: ${process.env.DB_PORT}`,
    );

  } catch (error: unknown) {
    // Handle connection errors

    if (error instanceof Error) {
      // Log detailed error message if available
      logger.error(`❌ DB connection failed: ${error.message}`);
    } else {
      // Fallback for unknown error types
      logger.error("❌ DB connection failed");
    }

    // Exit the application if DB connection fails (critical failure)
    process.exit(1);
  }
};

export default connectDB;
export { prisma };
