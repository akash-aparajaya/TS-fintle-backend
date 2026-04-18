"use strict";
// Database configuration and connection handler using Prisma ORM
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.prisma = void 0;
require("dotenv/config");
const client_1 = require("@prisma/client");
const adapter_pg_1 = require("@prisma/adapter-pg");
const logger_1 = __importDefault(require("../utils/logger"));
// Create PostgreSQL adapter using connection string from environment variables
const adapter = new adapter_pg_1.PrismaPg({
    connectionString: process.env.DATABASE_URL, // Ensure this is defined in .env
});
// Initialize Prisma Client with the custom adapter
const prisma = new client_1.PrismaClient({ adapter });
exports.prisma = prisma;
// Function to establish database connection
const connectDB = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Attempt to connect to the database
        yield prisma.$connect();
        // Log success message with database name
        logger_1.default.info(`🗄️  Database connected successfully | DB: ${process.env.DB_NAME}`);
        // Log additional DB details for debugging (use carefully in production)
        logger_1.default.verbose(`🗄️  DB host: ${process.env.DB_HOST}, DB Port: ${process.env.DB_PORT}`);
    }
    catch (error) {
        // Handle connection errors
        if (error instanceof Error) {
            // Log detailed error message if available
            logger_1.default.error(`❌ DB connection failed: ${error.message}`);
        }
        else {
            // Fallback for unknown error types
            logger_1.default.error("❌ DB connection failed");
        }
        // Exit the application if DB connection fails (critical failure)
        process.exit(1);
    }
});
exports.default = connectDB;
