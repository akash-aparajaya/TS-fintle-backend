"use strict";
// ======================================================
// Express Application Setup
// Handles middleware, routes, and global error handling
// ======================================================
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// Import core dependencies
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const morgan_1 = __importDefault(require("morgan"));
// Import custom middlewares
const logger_middleware_1 = __importDefault(require("./middlewares/logger.middleware")); // Custom request logging
const error_middleware_1 = __importDefault(require("./middlewares/error.middleware")); // Centralized error handler
// Import route modules
const auth_routes_1 = __importDefault(require("./routes/auth.routes")); // Authentication-related routes
const user_routes_1 = __importDefault(require("./routes/user.routes")); // User-related routes
// Initialize Express application
const app = (0, express_1.default)();
// =====================
// Global Middlewares
// =====================
// Enable Cross-Origin Resource Sharing (allows frontend to access backend)
app.use((0, cors_1.default)());
// Parse incoming JSON requests (req.body)
app.use(express_1.default.json());
// HTTP request logger (logs method, URL, status, response time)
app.use((0, morgan_1.default)("dev"));
// Custom request logger (for advanced logging / tracking)
app.use(logger_middleware_1.default);
// =====================
// Routes
// =====================
// Health check / default route
app.get("/", (req, res) => {
    res.send("🚀 API running...");
});
// Authentication routes (e.g., login, register, OTP, etc.)
app.use("/api/auth", auth_routes_1.default);
// User management routes (e.g., profile, update, etc.)
app.use("/api/users", user_routes_1.default);
// =====================
// Error Handling Middleware
// =====================
// Centralized error handler (must be the last middleware)
app.use(error_middleware_1.default);
// Export app instance (used in server.ts to start the server)
exports.default = app;
