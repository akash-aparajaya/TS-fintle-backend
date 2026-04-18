"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRefreshToken = exports.verifyAccessToken = exports.generateRefreshToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
// ======================================================
// JWT Configuration
// ======================================================
// Ensure env variables are treated as valid strings
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
// Token expiry configuration
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "15m";
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || "7d";
// ======================================================
// Generate Access Token (short-lived)
// ======================================================
const generateAccessToken = (payload) => {
    const options = {
        expiresIn: JWT_EXPIRES_IN,
    };
    return jsonwebtoken_1.default.sign(payload, ACCESS_SECRET, options);
};
exports.generateAccessToken = generateAccessToken;
// ======================================================
// Generate Refresh Token (long-lived)
// ======================================================
const generateRefreshToken = (payload) => {
    const options = {
        expiresIn: JWT_REFRESH_EXPIRES_IN,
    };
    return jsonwebtoken_1.default.sign(payload, REFRESH_SECRET, options);
};
exports.generateRefreshToken = generateRefreshToken;
// ======================================================
// Verify Access Token
// ======================================================
const verifyAccessToken = (token) => {
    return jsonwebtoken_1.default.verify(token, ACCESS_SECRET);
};
exports.verifyAccessToken = verifyAccessToken;
// ======================================================
// Verify Refresh Token
// ======================================================
const verifyRefreshToken = (token) => {
    return jsonwebtoken_1.default.verify(token, REFRESH_SECRET);
};
exports.verifyRefreshToken = verifyRefreshToken;
