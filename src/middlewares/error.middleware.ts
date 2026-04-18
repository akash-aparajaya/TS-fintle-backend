import { Request, Response, NextFunction } from "express";
import logger from "../utils/logger";
import AppError from "../utils/appError";

const errorMiddleware = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal Server Error";

  // Handle unknown errors
  if (!(err instanceof AppError)) {
    statusCode = 500;
    message = "Something went wrong";
  }

  const formatStack = (err: Error) => {
    if (!err.stack) return err.message;

    const lines = err.stack.split("\n");

    const message = lines[0]; // Error message
    const locationLine = lines[1] || "";

    // Extract only file name + line
    const match = locationLine.match(/src\\(.*)/);

    const location = match ? match[1] : locationLine.trim();

    return `❌ ${message} - location📍: ${location}`;
  };

  // Log error
  logger.error(
    `❌ Error: ${req.method} ${req.url} | Status: ${statusCode} - ${err.message}`,
  );
  logger.error(formatStack(err));

  res.status(statusCode).json({
    success: false,
    message,
  });
};

export default errorMiddleware;
