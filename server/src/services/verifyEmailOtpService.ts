import User from "../models/user.js";
import AppError from "../utils/AppError.js";
import { verifyOtpHash } from "../utils/otp.js";

const MAX_OTP_ATTEMPTS = 5;

const verifyEmailOtp = async (
  userId: string,
  submittedOtp: string
): Promise<void> => {
  // Reject malformed OTPs before database operations.
  if (!/^\d{6}$/.test(submittedOtp)) {
    throw new AppError("Invalid OTP", 400);
  }

  const now = new Date();

  // Atomically consume one verification attempt.
  const user = await User.findOneAndUpdate(
    {
      _id: userId,
      isEmailVerified: false,
      emailVerificationOtpHash: { $exists: true },
      emailVerificationOtpExpiresAt: { $gt: now },
      emailVerificationOtpAttempts: { $lt: MAX_OTP_ATTEMPTS },
    },
    {
      $inc: { emailVerificationOtpAttempts: 1 },
    },
    { new: true }
  ).select(
    "+emailVerificationOtpHash +emailVerificationOtpExpiresAt +emailVerificationOtpAttempts"
  );

  if (!user || !user.emailVerificationOtpHash) {
    throw new AppError(
      "OTP is invalid, expired, or maximum attempts exceeded",
      400
    );
  }

  const isMatch = verifyOtpHash(
    submittedOtp,
    user.emailVerificationOtpHash
  );

  if (!isMatch) {
    throw new AppError("Invalid OTP", 400);
  }

  // Verify the account and invalidate the OTP.
  const result = await User.updateOne(
    {
      _id: userId,
      isEmailVerified: false,
      emailVerificationOtpHash: user.emailVerificationOtpHash,
    },
    {
      $set: {
        isEmailVerified: true,
        emailVerificationOtpAttempts: 0,
      },
      $unset: {
        emailVerificationOtpHash: 1,
        emailVerificationOtpExpiresAt: 1,
        emailVerificationOtpLastSentAt: 1,
      },
    }
  );

  if (result.modifiedCount === 0) {
    throw new AppError("OTP is no longer valid", 400);
  }
};

export default verifyEmailOtp;