"use strict";
// Entry point of the application: connects to DB and starts the server safely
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
require("dotenv/config");
const app_1 = __importDefault(require("./app"));
const db_1 = __importDefault(require("./config/db"));
const logger_1 = __importDefault(require("./utils/logger"));
const PORT = process.env.PORT || 4000;
// Function to initialize and start the server
const startServer = () => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // Step 1: Establish database connection before starting server
        yield (0, db_1.default)();
        // Step 2: Start the Express server on the specified PORT
        app_1.default.listen(PORT, () => {
            // Log success message once server is up and running
            logger_1.default.info(`🚀 Server running on http://localhost:${PORT}`);
        });
    }
    catch (error) {
        // Step 3: Handle any errors during startup (DB or server issues)
        if (error instanceof Error) {
            // Log detailed error message if it's a known Error object
            logger_1.default.error(`❌ Server failed to start: ${error.message}`);
        }
        else {
            // Fallback for unknown error types
            logger_1.default.error("❌ Server failed to start");
        }
        // Step 4: Exit process with failure code (important for production & monitoring tools)
        process.exit(1);
    }
});
// Invoke the server start function
startServer();
