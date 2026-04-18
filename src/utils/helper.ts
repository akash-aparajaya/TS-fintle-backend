import crypto from "crypto";
import e from "express";

// ✅ Define return type
type OTPResponse = {
  otp: string;
  expiresAt: number;
};

/**
 * Generate secure OTP with expiry
 */
export const generateOTP = ( length: number = 6, expiryMinutes: number = 5 ): OTPResponse => {
  // ✅ Validate OTP length
  if (length < 4 || length > 10) {
    throw new Error("OTP length should be between 4 and 10 digits");
  }

  // ✅ Generate min & max based on length
  const min = Math.pow(10, length - 1);
  const max = Math.pow(10, length) - 1;

  // ✅ Generate secure random OTP
  const otp = crypto.randomInt(min, max).toString();

  // ✅ Set expiry time (milliseconds)
  const expiresAt = Date.now() + expiryMinutes * 60 * 1000;

  return { otp, expiresAt };
};
