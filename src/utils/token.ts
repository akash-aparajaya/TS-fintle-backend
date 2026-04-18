import jwt, { Secret, SignOptions, JwtPayload } from "jsonwebtoken";

// ======================================================
// JWT Configuration
// ======================================================

// Ensure env variables are treated as valid strings
const ACCESS_SECRET: Secret = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET: Secret = process.env.JWT_REFRESH_SECRET as string;

// Token expiry configuration
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "15m";
const JWT_REFRESH_EXPIRES_IN = process.env.JWT_REFRESH_EXPIRES_IN || "7d";

// Define payload structure (customize as needed)
interface CustomJwtPayload extends JwtPayload {
  userId: string;
}

// ======================================================
// Generate Access Token (short-lived)
// ======================================================
export const generateAccessToken = (payload: CustomJwtPayload): string => {
  const options: SignOptions = {
    expiresIn: JWT_EXPIRES_IN as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, ACCESS_SECRET, options);
};

// ======================================================
// Generate Refresh Token (long-lived)
// ======================================================
export const generateRefreshToken = (payload: CustomJwtPayload): string => {
  const options: SignOptions = {
    expiresIn: JWT_REFRESH_EXPIRES_IN as SignOptions["expiresIn"],
  };

  return jwt.sign(payload, REFRESH_SECRET, options);
};

// ======================================================
// Verify Access Token
// ======================================================
export const verifyAccessToken = (token: string): CustomJwtPayload => {
  return jwt.verify(token, ACCESS_SECRET) as CustomJwtPayload;
};

// ======================================================
// Verify Refresh Token
// ======================================================
export const verifyRefreshToken = (token: string): CustomJwtPayload => {
  return jwt.verify(token, REFRESH_SECRET) as CustomJwtPayload;
};