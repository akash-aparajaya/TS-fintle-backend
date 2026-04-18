// ======================================================
// Express Application Setup
// Handles middleware, routes, and global error handling
// ======================================================

// Import core dependencies
import express from "express";
import cors from "cors";
import morgan from "morgan";

// Import custom middlewares
import requestLogger from "./middlewares/logger.middleware"; // Custom request logging
import errorHandler from "./middlewares/error.middleware";   // Centralized error handler

// Import route modules
import authRoutes from "./routes/auth.routes";   // Authentication-related routes
import userRoutes from "./routes/user.routes";   // User-related routes

import helmet from "helmet";
// Initialize Express application
const app = express();

// =====================
// Global Middlewares
// =====================

// Enable Cross-Origin Resource Sharing (allows frontend to access backend)
app.use(cors());

// Secure HTTP headers
app.use(helmet());

// Parse incoming JSON requests (req.body)
app.use(express.json());

// HTTP request logger (logs method, URL, status, response time)
app.use(morgan("dev"));

// Custom request logger (for advanced logging / tracking)
app.use(requestLogger);

// =====================
// Routes
// =====================

// Health check / default route
app.get("/", (req, res) => {
  res.send("🚀 API running...");
});

// Authentication routes (e.g., login, register, OTP, etc.)
app.use("/api/auth", authRoutes);

// User management routes (e.g., profile, update, etc.)
app.use("/api/users", userRoutes);

// =====================
// Error Handling Middleware
// =====================

// Centralized error handler (must be the last middleware)
app.use(errorHandler);

// Export app instance (used in server.ts to start the server)
export default app;