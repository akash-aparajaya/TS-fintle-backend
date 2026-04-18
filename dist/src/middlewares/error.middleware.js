"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("../utils/logger"));
const appError_1 = __importDefault(require("../utils/appError"));
const errorMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";
    // Handle unknown errors
    if (!(err instanceof appError_1.default)) {
        statusCode = 500;
        message = "Something went wrong";
    }
    const formatStack = (err) => {
        if (!err.stack)
            return err.message;
        const lines = err.stack.split("\n");
        const message = lines[0]; // Error message
        const locationLine = lines[1] || "";
        // Extract only file name + line
        const match = locationLine.match(/src\\(.*)/);
        const location = match ? match[1] : locationLine.trim();
        return `❌ ${message} - location📍: ${location}`;
    };
    // Log error
    logger_1.default.error(`❌ Error: ${req.method} ${req.url} | Status: ${statusCode} - ${err.message}`);
    logger_1.default.error(formatStack(err));
    res.status(statusCode).json({
        success: false,
        message,
    });
};
exports.default = errorMiddleware;
