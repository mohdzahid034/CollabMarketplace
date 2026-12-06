import { randomInt, createHmac, timingSafeEqual } from "crypto";
import env from "../config/env.js";

// Generate a cryptographically secure 6-digit OTP
export const generateOtp = (): string => {
  return randomInt(100000, 1000000).toString();
};

// Convert OTP into a secure HMAC hash
export const hashOtp = (otp: string): string => {
  return createHmac("sha256", env.OTP_SECRET)
    .update(otp)
    .digest("hex");
};

// Compare two OTP hashes safely
export const verifyOtpHash = (
  submittedOtp: string,
  storedHash: string
): boolean => {
  const submittedHash = Buffer.from(hashOtp(submittedOtp), "hex");
  const originalHash = Buffer.from(storedHash, "hex");

  if (submittedHash.length !== originalHash.length) {
    return false;
  }

  return timingSafeEqual(submittedHash, originalHash);
};