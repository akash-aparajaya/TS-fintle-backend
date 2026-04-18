"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = require("winston");
const { combine, timestamp, printf, colorize, errors } = winston_1.format;
// Custom log format
const logFormat = printf(({ level, message, timestamp, stack }) => {
    const msg = typeof message === "object" ? JSON.stringify(message) : message;
    return stack
        ? `${timestamp} [${level}]: ${stack}` // for errors with stack
        : `${timestamp} [${level}]: ${msg}`;
});
// Create logger
const logger = (0, winston_1.createLogger)({
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
    format: combine(errors({ stack: true }), // capture error stack
    timestamp({ format: "YYYY-MM-DD HH:mm:ss" }), colorize({ all: true }), logFormat),
    transports: [
        // Console logs
        new winston_1.transports.Console(),
        // // Error logs file
        // new transports.File({
        //   filename: "logs/error.log",
        //   level: "error",
        // }),
        // // All logs file
        // new transports.File({
        //   filename: "logs/combined.log",
        // }),
    ],
});
exports.default = logger;
